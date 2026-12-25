import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, kind = A[1], A[2], A[3]
big = kind in ("big", "crowd")
print(n, t)
print(*[rng.randint(1, 10**6 if big else 20) for _ in range(n)])
if kind == "calm":
    print(*[0] * n)
elif kind == "broken":
    print(*[rng.randint(9, 20) for _ in range(n)])
else:
    print(*[rng.choice([0, 0, 1, 2, 3]) for _ in range(n)])
for i in range(t):
    if (kind == "days" and i % 2) or (kind == "mix" and rng.randint(1, 6) == 1):
        print(0)
        continue
    k = 8 if kind in ("crowd", "big", "same") else rng.randint(1, 8)
    one = rng.randrange(n)
    pick = [one] * k if kind == "same" else [rng.randrange(min(n, 3) if kind == "crowd" else n) for _ in range(k)]
    print(k, *pick)
