import sys

# Plainly correct: write down every tile the robot stands on, the start included,
# in a list. At the end, the number of different tiles is the size of the set of
# that list. The move rule is spelled out with 4 separate if-checks.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
r, c = int(data[2]), int(data[3])
grid = data[4:4 + n]
cmds = data[4 + n]
path = [(r, c)]
for ch in cmds:
    nr, nc = r, c
    if ch == "U":
        nr -= 1
    if ch == "D":
        nr += 1
    if ch == "L":
        nc -= 1
    if ch == "R":
        nc += 1
    ok = 1 <= nr <= n and 1 <= nc <= m
    if ok and grid[nr - 1][nc - 1] == "#":
        ok = False
    if ok:
        r, c = nr, nc
    path.append((r, c))
print(len(set(path)))
print(r, c)
