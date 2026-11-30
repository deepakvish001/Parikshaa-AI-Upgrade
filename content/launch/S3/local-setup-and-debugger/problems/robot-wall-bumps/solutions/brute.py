import sys

# Plainly correct, written differently: the grid is surrounded by a frame of walls, so a
# step off the grid is a step into a wall, and no edge test is needed.
data = sys.stdin.read().split()
rows, cols = int(data[0]), int(data[1])
framed = ["#" * (cols + 2)] + ["#" + data[2 + i] + "#" for i in range(rows)] + ["#" * (cols + 2)]
cmds = data[3 + rows]
for i in range(1, rows + 1):
    if "S" in framed[i]:
        r, c = i, framed[i].index("S")
bumps = 0
for ch in cmds:
    nr = r - (ch == "U") + (ch == "D")
    nc = c - (ch == "L") + (ch == "R")
    if framed[nr][nc] == "#":
        bumps += 1
    else:
        r, c = nr, nc
print(r, c, bumps)
