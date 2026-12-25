import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, walls, switches, kind = A[1], A[2], A[3], A[4], A[5]
g = []
for i in range(r):
    row = []
    for j in range(c):
        x = rng.randrange(100)
        row.append("#" if x < walls else "S" if x < walls + switches else ".")
    g.append(row)
if kind == "open":
    g[0][0] = g[r - 1][c - 1] = "."
elif kind == "ends":
    g[0][0] = g[r - 1][c - 1] = "S"
elif kind == "startswitch":
    g[0][0] = "S"
elif kind == "lockedstart":
    g[0][0] = "#"
elif kind == "lockedroom":
    g[r - 1][c - 1] = "#"
elif kind == "edgewall":
    g[0][0] = "."
    g[r - 1][c - 1] = "."
    if c > 2:
        g[0][c // 2] = "#"
    if r > 2:
        g[r // 2][0] = "#"
elif kind == "checker":
    g = [["S" if (i + j) % 2 else "." for j in range(c)] for i in range(r)]
print(r, c)
for row in g:
    print("".join(row))
