import sys

sys.setrecursionlimit(10000)

# Brute force: the plain search. Walk every knight path from the start, marking squares,
# and count the paths that cover every free square. No pruning at all.
MOVES = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]


def walk(grid, rows, cols, r, c, left):
    if left == 0:
        return 1
    total = 0
    for dr, dc in MOVES:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == '.':
            grid[nr][nc] = 'v'
            total += walk(grid, rows, cols, nr, nc, left - 1)
            grid[nr][nc] = '.'
    return total


data = sys.stdin.read().split()
pos = 0
t = int(data[pos]); pos += 1
out = []
for _ in range(t):
    rows, cols, sr, sc = map(int, data[pos:pos + 4]); pos += 4
    grid = [list(data[pos + r]) for r in range(rows)]; pos += rows
    free_count = sum(row.count('.') for row in grid)
    grid[sr][sc] = 'v'
    out.append(str(walk(grid, rows, cols, sr, sc, free_count - 1)))
print("\n".join(out))
