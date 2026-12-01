import sys

# Plainly correct: fill a real 2 x n grid. Always cover the first empty cell (column by
# column, top before bottom) with every piece that fits there: a vertical domino, a
# horizontal domino, or a 2 x 2 square. Count the full boards. Exponential: small n only.
sys.setrecursionlimit(10000)


def count(grid, n):
    for col in range(n):
        for row in range(2):
            if not grid[row][col]:
                total = 0
                if row == 0 and not grid[1][col]:  # vertical domino
                    grid[0][col] = grid[1][col] = True
                    total += count(grid, n)
                    grid[0][col] = grid[1][col] = False
                if col + 1 < n and not grid[row][col + 1]:  # horizontal domino
                    grid[row][col] = grid[row][col + 1] = True
                    total += count(grid, n)
                    grid[row][col] = grid[row][col + 1] = False
                if row == 0 and col + 1 < n and not grid[1][col] and not grid[0][col + 1] and not grid[1][col + 1]:
                    for r in range(2):  # 2 x 2 square
                        for c in (col, col + 1):
                            grid[r][c] = True
                    total += count(grid, n)
                    for r in range(2):
                        for c in (col, col + 1):
                            grid[r][c] = False
                return total
    return 1


data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(1, t + 1):
    n = int(data[i])
    out.append(str(count([[False] * n for _ in range(2)], n)))
print("\n".join(out))
