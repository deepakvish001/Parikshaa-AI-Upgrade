import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, wall, door, style = A[1], A[2], A[3], A[4], A[5]
print(r, c)
if style == "snake":
    g = []
    for i in range(r):
        if i % 2 == 0:
            g.append(["."] * c)
        else:
            row = ["#"] * c
            row[c - 1 if i % 4 == 1 else 0] = "."
            g.append(row)
    g[0][0] = "S"
    last = r - 1 if (r - 1) % 2 == 0 else r - 2
    g[last][c - 1 if last % 4 == 0 else 0] = "T"
    if door:
        for i in range(0, r, 8):
            g[i][c // 2] = "D"
else:
    g = []
    for i in range(r):
        row = []
        for j in range(c):
            x = rng.randint(1, 100)
            row.append("#" if x <= wall else "D" if x <= wall + door else ".")
        g.append(row)
    s, t = rng.sample(range(r * c), 2)
    g[s // c][s % c] = "S"
    g[t // c][t % c] = "T"
for row in g:
    print("".join(row))
