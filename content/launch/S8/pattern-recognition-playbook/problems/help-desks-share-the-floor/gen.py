import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, walls, desks = A[1], A[2], A[3], A[4]
g = [["." for _ in range(c)] for _ in range(r)]
for i in range(r):
    for j in range(c):
        x = rng.randrange(100)
        if x < walls:
            g[i][j] = "#"
        elif x < walls + desks:
            g[i][j] = "D"
g[rng.randrange(r)][rng.randrange(c)] = "D"
print(r, c)
for row in g:
    print("".join(row))
