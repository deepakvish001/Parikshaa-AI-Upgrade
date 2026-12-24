import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, wall = A[1], A[2], A[3]
g = [["#" if rng.randint(1, 100) <= wall else "." for _ in range(c)] for _ in range(r)]
s, t = rng.sample(range(r * c), 2)
if len(A) > 4:
    s, t = 0, r * c - 1
g[s // c][s % c] = "S"
g[t // c][t % c] = "T"
print(r, c)
for row in g:
    print("".join(row))
