import sys

# Brute force in two steps: build the transpose t (m x n), then reverse every row of t.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
t = [[0] * n for _ in range(m)]
for r in range(n):
    for c in range(m):
        t[c][r] = g[r][c]
for row in t:
    row.reverse()
print("\n".join(" ".join(map(str, row)) for row in t))
