import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, kind = A[1], A[2]
if kind == "huge":
    m = rng.randint(c // 2, c)
    k = rng.randint(10**8, 10**9)
    count = [rng.randint(k, 10**9) for _ in range(c)]
elif kind == "one":
    k, m = rng.randint(1, 10**9), 1
    count = [rng.randint(1, 10**9) for _ in range(c)]
else:
    top = 9 if kind == "small" else 10**9
    k = rng.randint(1, top)
    if kind == "exact":
        m = rng.randint(1, c)
        count = [rng.choice([k, k, max(1, k - 1)]) for _ in range(c)]
    else:
        count = [rng.randint(1, top) for _ in range(c)]
        ready = sum(1 for a in count if a >= k)
        m = rng.randint(1, max(1, ready)) if rng.random() < 0.8 else rng.randint(1, c)
print(c, k, m)
print(*count)
