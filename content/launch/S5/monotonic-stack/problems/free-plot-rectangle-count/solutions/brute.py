import sys

# Every rectangle (top, left, bottom, right), checked with 2D prefix sums of blocked cells.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = data[2:2 + n]
P = [[0] * (m + 1) for _ in range(n + 1)]
for r in range(n):
    for c in range(m):
        P[r + 1][c + 1] = P[r][c + 1] + P[r + 1][c] - P[r][c] + (g[r][c] == "#")
total = 0
for t in range(n):
    for l in range(m):
        for b in range(t, n):
            for rr in range(l, m):
                if P[b + 1][rr + 1] - P[t][rr + 1] - P[b + 1][l] + P[t][l] == 0:
                    total += 1
print(total)
