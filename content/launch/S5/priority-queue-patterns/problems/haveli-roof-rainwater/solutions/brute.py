import sys

# Brute force: the water level of a tile is the smallest, over all paths to the edge, of the highest tile
# on the path. Start every inner level at "infinity" and relax level = max(h, smallest neighbour level)
# until nothing changes. Correct, but a long winding path needs one sweep per step.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    rows, cols = int(data[pos]), int(data[pos + 1])
    pos += 2
    h = []
    for _ in range(rows):
        h.append([int(x) for x in data[pos:pos + cols]])
        pos += cols
    INF = float("inf")
    lev = [[h[i][j] if i in (0, rows - 1) or j in (0, cols - 1) else INF for j in range(cols)] for i in range(rows)]
    changed = True
    while changed:
        changed = False
        for i in range(1, rows - 1):
            for j in range(1, cols - 1):
                best = min(lev[i - 1][j], lev[i + 1][j], lev[i][j - 1], lev[i][j + 1])
                v = max(h[i][j], best)
                if v < lev[i][j]:
                    lev[i][j] = v
                    changed = True
    water = sum(lev[i][j] - h[i][j] for i in range(rows) for j in range(cols))
    wet = sum(1 for i in range(rows) for j in range(cols) if lev[i][j] > h[i][j])
    out.append(f"{water} {wet}")
print("\n".join(out))
