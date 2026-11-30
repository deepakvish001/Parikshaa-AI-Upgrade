import sys

sys.setrecursionlimit(10000)

# Slow idea: the same search with visited marking, but without the dead-square check.
# It is correct, but on a 5 x 6 board it can make over 10^7 calls where the check needs 2 * 10^5.
MOVES = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]

visited = []
jumps = []


def count_tours(r, c, left):
    if left == 0:
        return 1
    total = 0
    for nr, nc in jumps[r][c]:
        if not visited[nr][nc]:
            visited[nr][nc] = True
            total += count_tours(nr, nc, left - 1)
            visited[nr][nc] = False
    return total


def main():
    global visited, jumps
    data = sys.stdin.read().split()
    pos = 0
    t = int(data[pos]); pos += 1
    out = []
    for _ in range(t):
        rows, cols, sr, sc = map(int, data[pos:pos + 4]); pos += 4
        grid = data[pos:pos + rows]; pos += rows
        visited = [[grid[r][c] == '#' for c in range(cols)] for r in range(rows)]
        jumps = [[[(r + dr, c + dc) for dr, dc in MOVES
                   if 0 <= r + dr < rows and 0 <= c + dc < cols and grid[r + dr][c + dc] == '.']
                  for c in range(cols)] for r in range(rows)]
        free_count = sum(row.count('.') for row in grid)
        visited[sr][sc] = True
        out.append(str(count_tours(sr, sc, free_count - 1)))
    print("\n".join(out))


main()
