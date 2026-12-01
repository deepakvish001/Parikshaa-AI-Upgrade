import sys

# WRONG: thinks in straight lines, like water between pillars in one row: the level of a tile is the
# smallest of the highest tiles to its left, right, up and down. Water can escape along a bent path,
# so this overfills some tiles.
data = sys.stdin.buffer.read().split()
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
    left = [[0] * cols for _ in range(rows)]
    right = [[0] * cols for _ in range(rows)]
    up = [[0] * cols for _ in range(rows)]
    down = [[0] * cols for _ in range(rows)]
    for i in range(rows):
        m = 0
        for j in range(cols):
            m = max(m, h[i][j])
            left[i][j] = m
        m = 0
        for j in range(cols - 1, -1, -1):
            m = max(m, h[i][j])
            right[i][j] = m
    for j in range(cols):
        m = 0
        for i in range(rows):
            m = max(m, h[i][j])
            up[i][j] = m
        m = 0
        for i in range(rows - 1, -1, -1):
            m = max(m, h[i][j])
            down[i][j] = m
    water = 0
    wet = 0
    for i in range(rows):
        for j in range(cols):
            lv = min(left[i][j], right[i][j], up[i][j], down[i][j])
            if lv > h[i][j]:
                water += lv - h[i][j]
                wet += 1
    out.append(f"{water} {wet}")
print("\n".join(out))
