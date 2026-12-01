import sys

# Brute force: keep the grid and add up the asked row or column again for every query.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
grid = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
pos = 2 + n * m
q = int(data[pos])
pos += 1
out = []
for _ in range(q):
    kind, idx = data[pos], int(data[pos + 1])
    pos += 2
    if kind == "R":
        total = sum(grid[idx - 1])
    else:
        total = sum(grid[i][idx - 1] for i in range(n))
    out.append(str(total))
print("\n".join(out))
