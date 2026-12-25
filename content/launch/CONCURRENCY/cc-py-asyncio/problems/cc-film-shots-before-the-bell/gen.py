import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
rows = []
for i in range(n):
    d = 3 if kind == "same" else rng.randint(1, 9)
    f = {"spoiled": 1}.get(kind, 1 if rng.randint(1, 4) == 1 else 0)
    rows.append((d, f, rng.randint(1, 1000000)))
free = [0] * k
for d, f, v in rows:
    c = free.index(min(free))
    free[c] += d
last = max(free)
t = {"never": -1, "now": 0, "late": min(3000, last + 3), "exact": min(3000, last), "first": 1, "spoiled": -1}.get(kind)
if t is None:
    t = rng.randint(1, max(1, min(3000, last - 1)))
print(n, k, t)
for r in rows:
    print(*r)
