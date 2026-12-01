import sys

# Brute force: make a grid of n by n spaces, paint the '#' cells (column j >= n - i on row i),
# then strip each row at the right end.
n = int(sys.stdin.read().split()[0])
grid = [[" "] * n for _ in range(n)]
for i in range(1, n + 1):
    for j in range(n):
        if j >= n - i:
            grid[i - 1][j] = "#"
print("\n".join("".join(row).rstrip() for row in grid))
