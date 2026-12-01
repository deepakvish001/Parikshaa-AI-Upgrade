import sys

# Brute force: for every cell, walk the whole grid and add every cell exactly one step away.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(data[2 + r * m + c]) for c in range(m)] for r in range(n)]
out = []
for r in range(n):
    row = []
    for c in range(m):
        total = 0
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1:
                    total += g[r2][c2]
        row.append(str(total))
    out.append(" ".join(row))
print("\n".join(out))
