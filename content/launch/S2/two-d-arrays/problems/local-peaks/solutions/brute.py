import sys

# Brute force: for every cell, walk the whole grid and look at every cell that is exactly one step away.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(data[2 + r * m + c]) for c in range(m)] for r in range(n)]
peaks = 0
for r in range(n):
    for c in range(m):
        ok = True
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1 and g[r2][c2] >= g[r][c]:
                    ok = False
        if ok:
            peaks += 1
print(peaks)
