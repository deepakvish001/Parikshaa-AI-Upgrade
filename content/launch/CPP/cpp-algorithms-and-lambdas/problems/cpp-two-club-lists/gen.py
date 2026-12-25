import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "apart":
    a = [rng.randint(1, 400000) for _ in range(n)]
    b = [rng.randint(500000, 999999) for _ in range(m)]
elif kind == "copy":
    a = [rng.randint(1, 8) for _ in range(n)]
    b = (a * (m // max(n, 1) + 1))[:m] if n else [1] * m
    rng.shuffle(b)
else:
    hi = {"small": 4, "wide": 999999, "one": 1}.get(kind, 12)
    lo = 999999 if kind == "big" else 1
    hi = max(hi, lo)
    a = [rng.randint(lo, hi) for _ in range(n)]
    b = [rng.randint(lo, hi) for _ in range(m)]
print(n, m)
print(*a)
print(*b)
