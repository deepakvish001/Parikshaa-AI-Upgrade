import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, q, kind = A[1], A[2], A[3], A[4]
print(r, c, q)
for _ in range(q):
    f = 1 if kind == "one" else rng.randint(1, 2)
    i = 1 if kind in ("shelf", "box") else rng.randint(1, r)
    j = 1 if kind in ("column", "box") else rng.randint(1, c)
    print(f, i, j, 1000 if kind == "box" else rng.randint(1, 1000))
