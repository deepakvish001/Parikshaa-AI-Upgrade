import sys

# Plainly correct: walk each ring clockwise into a list, then move it 1 step at a time,
# k % L times (the last card goes to the front each step), and write it back.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
g = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
t = 0
while 2 * t < n and 2 * t < m:
    cells = []
    i, j = t, t
    # every tile whose distance to the nearest edge is t, in clockwise order
    for j in range(t, m - t):
        cells.append((t, j))
    for i in range(t + 1, n - t):
        cells.append((i, m - 1 - t))
    if n - 1 - t > t:
        for j in range(m - 2 - t, t - 1, -1):
            cells.append((n - 1 - t, j))
    if m - 1 - t > t:
        for i in range(n - 2 - t, t, -1):
            cells.append((i, t))
    ring = [g[a][b] for a, b in cells]
    for _ in range(k % len(ring)):
        ring = [ring[-1]] + ring[:-1]
    for p, (a, b) in enumerate(cells):
        g[a][b] = ring[p]
    t += 1
print("\n".join(" ".join(map(str, row)) for row in g))
