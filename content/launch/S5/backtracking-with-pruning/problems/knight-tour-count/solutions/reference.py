import sys

sys.setrecursionlimit(10000)

MOVES = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]

visited = []  # visited[r][c] is True for squares on the path (blocked squares count as visited)
deg = []      # deg[r][c]: how many unvisited free squares one knight move away from (r, c)
jumps = []    # jumps[r][c]: the free squares one knight move away from (r, c)
dead = 0      # how many unvisited free squares have deg 0


def visit(r, c):
    # Choose (r, c): mark it and tell its neighbours that one of their free neighbours is gone.
    global dead
    visited[r][c] = True
    if deg[r][c] == 0:
        dead -= 1
    for nr, nc in jumps[r][c]:
        deg[nr][nc] -= 1
        if deg[nr][nc] == 0 and not visited[nr][nc]:
            dead += 1


def unvisit(r, c):
    # Unchoose (r, c): exactly undo visit(r, c), in reverse order.
    global dead
    for nr, nc in jumps[r][c]:
        if deg[nr][nc] == 0 and not visited[nr][nc]:
            dead -= 1
        deg[nr][nc] += 1
    if deg[r][c] == 0:
        dead += 1
    visited[r][c] = False


def count_tours(r, c, left):
    # The knight stands on (r, c); left free squares are still unvisited.
    # Return how many ways it can visit all of them, each exactly once.
    if left == 0:
        return 1  # viz: base
    # Dead-square check: an unvisited square with no unvisited neighbour can only be
    # entered from (r, c) and never left, so it must be the very last square.
    if left > 1 and dead > 0:
        return 0  # viz: prune
    total = 0
    for nr, nc in jumps[r][c]:
        if not visited[nr][nc]:
            visit(nr, nc)
            sub = count_tours(nr, nc, left - 1)
            total += sub  # viz: back
            unvisit(nr, nc)
    return total


def main():
    global visited, deg, jumps, dead
    data = sys.stdin.read().split()
    pos = 0
    t = int(data[pos]); pos += 1
    out = []
    for _ in range(t):
        rows, cols, sr, sc = map(int, data[pos:pos + 4]); pos += 4
        grid = data[pos:pos + rows]; pos += rows
        visited = [[grid[r][c] == '#' for c in range(cols)] for r in range(rows)]
        jumps = [[[] for _ in range(cols)] for _ in range(rows)]
        free_count = 0
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '#':
                    continue
                free_count += 1
                for dr, dc in MOVES:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == '.':
                        jumps[r][c].append((nr, nc))
        deg = [[len(jumps[r][c]) for c in range(cols)] for r in range(rows)]
        dead = sum(1 for r in range(rows) for c in range(cols) if grid[r][c] == '.' and deg[r][c] == 0)
        visit(sr, sc)
        out.append(str(count_tours(sr, sc, free_count - 1)))
    print("\n".join(out))


main()
