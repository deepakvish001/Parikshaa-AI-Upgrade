import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

D, n, kind = A[1], A[2], A[3]
print(D, n)
for i in range(n):
    l, r = sorted([rng.randint(1, D), rng.randint(1, D)])
    p = rng.randint(0, 100)
    if kind == "short":
        r = min(D, l + rng.randint(0, 2))
    elif kind == "sure":
        p = rng.choice([0, 0, 100, 50])
        r = min(D, l + rng.randint(0, max(1, D // 3)))
    elif kind == "sick":
        p = rng.choice([100, 99, 1])
    elif kind == "same":
        l = rng.choice([1, D // 2 + 1])
        r = min(D, l + D // 3)
    elif kind == "chain":
        step = max(1, D // n)
        l = min(D, 1 + i * step)
        r = min(D, l + rng.randint(0, step))
    elif kind == "full":
        l, r = 1, D
    print(l, r, p)
