import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, q, kind = A[1], A[2], A[3]
if kind == "one":
    sizes = [1] * h
elif kind == "big":
    sizes = [8] * h
else:
    sizes = [rng.randint(2, 6) for _ in range(h)]
print(h, q)
print(*sizes)
w = {"mix": (8, 1, 1), "calm": (10, 0, 0), "resets": (6, 0, 3), "aborts": (6, 2, 2), "burst": (10, 1, 1), "single": (8, 1, 1), "one": (8, 1, 1), "big": (8, 1, 1)}[kind]
pool = "a" * w[0] + "b" * w[1] + "r" * w[2]
for _ in range(q):
    op = rng.choice(pool)
    i = rng.randint(1, h)
    if op != "a":
        print(op, i)
        continue
    if kind == "burst":
        m = min(8, sizes[i - 1] + rng.randint(1, 3))
    elif kind == "single":
        m = 1
    else:
        m = rng.randint(1, 4)
    print(op, i, m)
