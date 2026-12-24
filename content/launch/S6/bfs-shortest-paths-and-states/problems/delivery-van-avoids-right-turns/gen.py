import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
if kind == "snake":
    g = [["."] * c for _ in range(r)]
    for i in range(1, r, 2):
        g[i] = ["#"] * c
        g[i][c - 1 if i % 4 == 1 else 0] = "."
    g[0][0] = "S"
    last = r - 1 if r % 2 == 1 else r - 2
    g[last][c - 1 if last % 4 == 0 else 0] = "T"
else:
    wall = int(kind)
    g = [["#" if rng.randint(1, 100) <= wall else "." for _ in range(c)] for _ in range(r)]
    s, t = rng.sample(range(r * c), 2)
    g[s // c][s % c] = "S"
    g[t // c][t % c] = "T"
print(r, c)
for row in g:
    print("".join(row))
