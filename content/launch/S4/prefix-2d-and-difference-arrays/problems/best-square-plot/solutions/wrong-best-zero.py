import sys

# Mistake: starts the best at 0, as if a plot could never lose money. When every square is
# negative, none beats 0, and it prints "0 1 1", a total that no square has.
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
P = [[0] * (m + 1) for _ in range(n + 1)]
pos = 3
for i in range(1, n + 1):
    for j in range(1, m + 1):
        P[i][j] = int(data[pos]) + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
        pos += 1
best, br, bc = 0, 1, 1
for r in range(1, n - k + 2):
    for c in range(1, m - k + 2):
        total = P[r + k - 1][c + k - 1] - P[r - 1][c + k - 1] - P[r + k - 1][c - 1] + P[r - 1][c - 1]
        if total > best:
            best, br, bc = total, r, c
print(best, br, bc)
