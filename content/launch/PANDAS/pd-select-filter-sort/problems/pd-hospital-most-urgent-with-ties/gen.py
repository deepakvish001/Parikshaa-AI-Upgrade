import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
per = max(1, min(top, 3000 // t))
print(t)
for _ in range(t):
    n = per if kind in ("big", "flat", "levels") else rng.randint(1, per)
    k = rng.randint(1, n)
    if kind == "over":
        k = rng.randint(n, 1000)
    if kind == "levels":
        k = rng.randint(2, 4)
    print(n, k)
    names = rng.sample(range(100000), n)
    for x in names:
        u = 7 if kind == "flat" else rng.randint(0, 100 if kind == "big" else 4)
        print(f"p{x}", u)
