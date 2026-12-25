import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, top, kind = A[1], A[2], A[3], A[4]
field = [["*" if rng.random() < 0.4 else "." for _ in range(c)] for _ in range(r)]
cost = lambda i, j, side: rng.randint(1, top)


def paint(f):
    for i in range(r):
        for j in range(c):
            field[i][j] = f(i, j)


if kind == "all":
    paint(lambda i, j: "*")
elif kind == "same":
    paint(lambda i, j: "*" if rng.random() < 0.6 else ".")
    cost = lambda i, j, side: top
elif kind == "allsame":
    paint(lambda i, j: "*")
    cost = lambda i, j, side: top
elif kind == "few":
    paint(lambda i, j: "*" if rng.random() < 0.12 else ".")
elif kind == "corners":
    paint(lambda i, j: "*" if i in (0, r - 1) and j in (0, c - 1) else ".")
elif kind == "top":
    # the huts are in the first row, the cheap lanes are far below it
    paint(lambda i, j: "*" if i == 0 and j in (0, c - 1) else ".")
    cost = lambda i, j, side: rng.randint(max(1, top // 2), top) if side == 0 and i < r - 1 else 1
elif kind == "ponds":
    paint(lambda i, j: "#" if rng.random() < 0.25 else "*" if rng.random() < 0.5 else ".")
elif kind == "stars":
    # crossings whose neighbours are dead ends: three or four walks through the middle
    paint(lambda i, j: "*" if (i % 2 == 1) != (j % 2 == 1) else "." if i % 2 == 1 or i % 4 == j % 4 == 0 else "#")
elif kind == "comb":
    paint(lambda i, j: "*" if j % 2 == 0 else "." if i == r // 2 else "#")
elif kind == "snake":
    paint(lambda i, j: "*" if i % 2 == 0 else "." if j == (c - 1 if i % 4 == 1 else 0) else "#")
elif kind == "blocks":
    # rings joined by one lane, so one lane is walked twice between two loops
    paint(lambda i, j: "*" if i % 3 < 2 else "." if j == c // 2 else "#")
elif kind == "cheapdown":
    cost = lambda i, j, side: rng.randint(1, max(1, top // 10)) if side else rng.randint(max(1, top // 2), top)
elif kind == "cheapacross":
    cost = lambda i, j, side: rng.randint(max(1, top // 2), top) if side else rng.randint(1, max(1, top // 10))
elif kind == "cut":
    # a row of water between the huts
    paint(lambda i, j: "#" if i == r // 2 else "*" if rng.random() < 0.5 else ".")
    field[0][0] = field[r - 1][c - 1] = "*"
elif kind == "one":
    paint(lambda i, j: ".")
elif kind == "nested":
    # rings inside rings
    paint(lambda i, j: "*" if min(i, j, r - 1 - i, c - 1 - j) % 2 == 0 else ".")
    cost = lambda i, j, side: rng.randint(1, max(1, top // 10)) if (min(i, r - 1 - i) % 2 == 0 if side == 0 else min(j, c - 1 - j) % 2 == 0) else top
if not any("*" in row for row in field):
    field[rng.randrange(r)][rng.randrange(c)] = "*"
print(r, c)
for row in field:
    print("".join(row))
if c > 1:
    for i in range(r):
        print(*[cost(i, j, 0) for j in range(c - 1)])
for i in range(r - 1):
    print(*[cost(i, j, 1) for j in range(c)])
