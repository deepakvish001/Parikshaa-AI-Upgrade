import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, kind = A[1], A[2], A[3]
ks = [rng.randint(1, hi) for _ in range(q)]
total = sum(ks)
if kind == "plenty":
    s = total + rng.randint(0, 5)
elif kind == "exact":
    s = total
elif kind == "tight":
    s = max(ks[:2]) + rng.randint(0, max(0, min(ks[:2]) - 1)) if q > 1 else ks[0]
elif kind == "none":
    s = 0
else:
    s = rng.randint(0, total)
print(min(s, 100000), q)
print(*ks)
