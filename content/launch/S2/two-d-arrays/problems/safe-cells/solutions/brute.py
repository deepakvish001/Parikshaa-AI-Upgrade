import sys

# Brute force: for every safe cell, walk the whole grid and count the mines exactly one step away.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = data[2:2 + n]
out = []
for r in range(n):
    line = ""
    for c in range(m):
        if g[r][c] == "*":
            line += "*"
            continue
        mines = 0
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1 and g[r2][c2] == "*":
                    mines += 1
        line += str(mines)
    out.append(line)
print("\n".join(out))
