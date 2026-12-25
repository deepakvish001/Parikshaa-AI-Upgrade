import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind, top = A[1], A[2], A[3], A[4]
ps = {"allstock": 100, "nostock": 0, "rare": 90}.get(kind, 60)
pl = {"allloose": 100, "noloose": 0, "rare": 8}.get(kind, 35)
print(m, q)
print(*[1 if rng.randint(1, 100) <= ps else 0 for _ in range(m)])
print(*[1 if rng.randint(1, 100) <= pl else 0 for _ in range(m)])
left = 100000
for i in range(q):
    if kind == "long":
        k = left // (q - i)
    else:
        k = rng.randint(0, top)
    k = min(k, left)
    left -= k
    if kind == "repeat":
        base = rng.randint(1, m)
        codes = [base if rng.randint(1, 4) > 1 else rng.randint(1, m) for _ in range(k)]
    else:
        codes = [rng.randint(1, m) for _ in range(k)]
    print(k, *codes)
