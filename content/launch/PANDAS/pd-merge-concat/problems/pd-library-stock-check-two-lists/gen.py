import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if kind == "big" else rng.randint(0, n)
    top = 1000000 if kind == "big" else 2 * n + 2
    pool = rng.sample(range(1, top + 1), min(top, 2 * n))
    a = rng.sample(pool, size)
    if kind == "same":
        b = rng.sample(a, len(a))
    elif kind == "apart":
        b = rng.sample([x for x in pool if x not in set(a)], rng.randint(0, n // 2))
    else:
        b = rng.sample(pool, size if kind == "big" else rng.randint(0, n))
    hi = 1 if kind in ("zeros", "apart") else 3
    print(len(a), len(b))
    for k in a + b:
        print(k, rng.randint(0, hi))
