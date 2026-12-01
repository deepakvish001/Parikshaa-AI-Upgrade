import sys

# Plainly correct: a 2D prefix table P, then every rectangle (r1, c1) .. (r2, c2) in O(1) each.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
P = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        v = int(data[2 + (i - 1) * m + (j - 1)])
        P[i][j] = v + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
best = None
for r1 in range(1, n + 1):
    for r2 in range(r1, n + 1):
        for c1 in range(1, m + 1):
            for c2 in range(c1, m + 1):
                s = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
                if best is None or s > best:
                    best = s
print(best)
