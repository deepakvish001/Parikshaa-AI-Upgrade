import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for _ in range(q):
    i = 1 if kind == "one" else rng.randint(1, n)
    if rng.randint(1, 4) == 1:
        print(2, i)
    else:
        r = 0 if kind == "zero" else rng.choice([4, 5, 6, 7]) if kind == "big" else rng.choice([0, 0, 0, 1, 4]) if kind == "quiet" else rng.randint(0, 7)
        print(1, i, r)
