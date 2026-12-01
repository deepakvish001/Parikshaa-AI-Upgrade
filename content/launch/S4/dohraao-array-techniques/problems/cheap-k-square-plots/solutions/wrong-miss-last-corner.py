import sys

# Wrong: the top-left corners run over rows 1..n - k and columns 1..m - k, one short of the
# last ones (n - k + 1 and m - k + 1), so the squares touching the bottom row or the right
# column are never checked.
data = sys.stdin.buffer.read().split()
n, m, k, S = int(data[0]), int(data[1]), int(data[2]), int(data[3])
pos = 4
P = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    run = 0
    for j in range(1, m + 1):
        run += int(data[pos])
        pos += 1
        P[i][j] = P[i - 1][j] + run
count = 0
for r in range(1, n - k + 1):
    for c in range(1, m - k + 1):
        r2, c2 = r + k - 1, c + k - 1
        if P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1] <= S:
            count += 1
print(count)
