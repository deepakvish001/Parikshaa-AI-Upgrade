import sys

# Plainly correct: for every plot, walk out in the 4 slanting directions until the edge of the
# ground and add every plot met, plus the plot itself once.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [[int(data[pos + i * m + j]) for j in range(m)] for i in range(n)]
    pos += n * m
    best = -1
    for r in range(n):
        for c in range(m):
            total = a[r][c]
            for dr, dc in ((-1, -1), (-1, 1), (1, -1), (1, 1)):
                i, j = r + dr, c + dc
                while 0 <= i < n and 0 <= j < m:
                    total += a[i][j]
                    i += dr
                    j += dc
            best = max(best, total)
    out.append(str(best))
print("\n".join(out))
