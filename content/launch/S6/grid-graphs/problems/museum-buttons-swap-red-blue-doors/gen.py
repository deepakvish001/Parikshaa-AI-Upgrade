import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, wall, door, button = A[1], A[2], A[3], A[4], A[5]
rows = []
for r in range(n):
    row = []
    for c in range(m):
        x = rng.randint(1, 100)
        if x <= wall:
            row.append("#")
        elif x <= wall + door:
            row.append(rng.choice("RB"))
        elif x <= wall + door + button:
            row.append("*")
        else:
            row.append(".")
    rows.append(row)
if wall < 0:
    rows = [["."] * m for _ in range(n)]
    s, e = n * m - 1, 0
else:
    s, e = rng.sample(range(n * m), 2)
rows[s // m][s % m] = "S"
rows[e // m][e % m] = "E"
print(n, m)
for row in rows:
    print("".join(row))
