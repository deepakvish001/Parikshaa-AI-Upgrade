import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
rows = [["."] * c for _ in range(r)]
if kind == "random":
    for i in range(r):
        for j in range(c):
            if rng.random() < 0.18:
                rows[i][j] = "#"
elif kind == "few":
    for _ in range(rng.randint(1, 3)):
        rows[rng.randrange(r)][rng.randrange(c)] = "#"
elif kind == "dense":
    for i in range(r):
        for j in range(c):
            if rng.random() < 0.55:
                rows[i][j] = "#"
elif kind == "stripes":
    for i in range(2, r, 3):
        for j in range(c):
            if j != i % c:
                rows[i][j] = "#"
elif kind == "columns":
    for i in range(r):
        for j in range(c // 2, c, c // 2 + 1):
            if i % 5:
                rows[i][j] = "#"
elif kind == "lattice":
    for i in range(1, r, 2):
        for j in range(1, c, 2):
            rows[i][j] = "#"
print(r, c)
for row in rows:
    print("".join(row))
