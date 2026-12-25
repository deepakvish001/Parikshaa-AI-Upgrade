import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

d, p, kind = A[1], A[2], A[3]
print(d, p)
print(*[0 if kind == "zero" else 1000000 if kind == "big" else rng.randint(0, 50) for _ in range(d)])
for i in range(p):
    dept = 1 if kind == "one" else (i % d) + 1 if kind == "turns" else rng.randint(1, d)
    hi = 1 if kind == "fast" else 20
    print(dept, rng.randint(1, hi), rng.randint(1, hi))
