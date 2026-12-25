import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, lo, hi, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    m = rng.randint(lo, hi)
    hs = [rng.randint(0, 100) for _ in range(m)]
    if kind == "two":
        hs = [rng.choice([3, 4]) for _ in range(m)]
    i, j = rng.sample(range(m), 2)
    hs[i], hs[j] = rng.sample([3, 4] if kind == "two" else list(range(101)), 2)
    a, b = rng.randint(0, 9), rng.randint(0, 90)
    print(m)
    for h in hs:
        if kind == "exact":
            y = a * h + b
        elif kind == "noisy":
            y = min(1000, max(0, a * h + b + rng.randint(-20, 20)))
        else:
            y = rng.randint(0, 1000)
        print(h, y)
