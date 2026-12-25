import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
letters = "XYZxyz"
if kind == "two":
    letters = rng.choice(["XY", "XZ", "yZ", "Xy"])
if kind == "one":
    letters = rng.choice("XYZxyz")
if kind == "upper":
    letters = "XYZ"
plan = "".join(rng.choice(letters) for _ in range(n))
M = 3 if kind == "tiny" else 10**6
print(n, q)
print(plan)
for i in range(q):
    if kind == "long":
        l, r = rng.randint(1, max(1, n // 100)), rng.randint(n - n // 100, n)
        l, r = min(l, r), max(l, r)
    elif kind == "single":
        l = r = rng.randint(1, n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    p = [rng.randint(-M, M) for _ in range(3)]
    print(l, r, *p)
