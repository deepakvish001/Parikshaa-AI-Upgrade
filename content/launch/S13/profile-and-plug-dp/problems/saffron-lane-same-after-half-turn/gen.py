import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
g = [["."] * c for _ in range(r)]


def drop(sign, part):
    for i in range(r):
        for j in range(c):
            if rng.random() < part:
                g[i][j] = sign


if kind == "pumps":
    drop("#", 0.08)
elif kind == "views":
    drop("*", 0.12)
elif kind == "mixed":
    drop("*", 0.08)
    drop("#", 0.05)
elif kind == "one":
    # one sign, in the lower half
    g[rng.randint((r + 1) // 2, r - 1)][rng.randint(0, c - 1)] = rng.choice("*#")
elif kind == "clash":
    # a view point whose turned partner has a pump
    i, j = rng.randint(0, r - 1), rng.randint(0, c - 1)
    g[i][j] = "*"
    g[r - 1 - i][c - 1 - j] = "#"
elif kind == "all":
    g = [["*"] * c for _ in range(r)]
elif kind == "ring":
    for j in range(c):
        g[0][j] = "*"
elif kind == "low":
    # view points only in the lower half
    for i in range((r + 1) // 2, r):
        for j in range(c):
            if rng.random() < 0.25:
                g[i][j] = "*"
elif kind == "gate":
    # the middle can be passed only at a few columns
    for j in range(c):
        if j not in (0, 1, c - 2, c - 1):
            g[r // 2][j] = "#"
elif kind == "belt":
    for j in range(c):
        g[r // 2][j] = "*"
elif kind == "rooms":
    for i in range(2, r - 2, 5):
        g[i][rng.randint(0, c - 1)] = "#"
print(r, c)
for row in g:
    print("".join(row))
