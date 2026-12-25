import sys

data = sys.stdin.read().split()
R, C, t = int(data[0]), int(data[1]), int(data[2])
g = data[3:]
flat = "".join(g)
r, c = divmod(flat.index("S"), C)
d, side, turns = 1, 0, 0
step = [(-1, 0), (0, 1), (1, 0), (0, -1)]
for _ in range(t):
    y, x = r + step[d][0], c + step[d][1]
    if y < 0 or x < 0 or y >= R or x >= C or g[y][x] == "#":
        d = (d + 1) % 4 if side == 0 else (d - 1) % 4
        side = 1 - side
        turns += 1
    else:
        r, c = y, x
        if g[r][c] == "*":
            side = 1 - side
print(r + 1, c + 1, "NESW"[d], turns)
