import sys

# Brute force: for each row, find the max with max(), then search again for its first column.
# For the overall max, list every cell in row-major order and take the first one with the biggest value.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(data[2 + r * m + c]) for c in range(m)] for r in range(n)]
out = []
for r in range(n):
    top = max(g[r])
    out.append(f"{top} {g[r].index(top) + 1}")
cells = [(g[r][c], r, c) for r in range(n) for c in range(m)]
top = max(v for v, _, _ in cells)
for v, r, c in cells:
    if v == top:
        out.append(f"{r + 1} {c + 1}")
        break
print("\n".join(out))
