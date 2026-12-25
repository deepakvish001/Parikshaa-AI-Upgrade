import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, kind = A[1], A[2], A[3]
g = [["."] * C for _ in range(R)]
free = lambda: (rng.randrange(R), rng.randrange(C))
if kind in ("snake", "snakeoff"):
    for i in range(1, R, 2):
        for j in range(C):
            g[i][j] = "#"
        g[i][0 if (i // 2) % 2 else C - 1] = "."
    g[0][0] = "S"
    last = R - 1 if (R - 1) % 2 == 0 else R - 2
    end = (last, 0 if (last // 2) % 2 else C - 1)
    if kind == "snake":
        g[0][2] = "a"
        g[end[0]][end[1]] = "E"
    else:
        g[last][C // 2] = "B"
        g[end[0]][end[1]] = "E"
else:
    wall, sw, gate = {"open": (5, 3, 5), "walls": (30, 5, 8), "gates": (10, 8, 25), "few": (20, 3, 10), "switches": (10, 25, 20)}[kind]
    for i in range(R):
        for j in range(C):
            x = rng.randrange(100)
            if x < wall:
                g[i][j] = "#"
            elif x < wall + sw:
                g[i][j] = rng.choice("abcd")
            elif x < wall + sw + gate:
                g[i][j] = rng.choice("ABCD")
    s = free()
    e = free()
    while e == s:
        e = free()
    g[s[0]][s[1]] = "S"
    g[e[0]][e[1]] = "E"
print(R, C)
for row in g:
    print("".join(row))
