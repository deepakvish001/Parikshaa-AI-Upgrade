import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = top if kind in ("big", "one", "own") else rng.randint(1, top)
    if kind == "small":
        k = rng.randint(1, 3)
        s = [rng.randint(1, 4) for _ in range(n)]
        w = [rng.randint(1, 5) for _ in range(n)]
    else:
        w = [rng.randint(1, 10**6) for _ in range(n)]
        if kind == "one":
            s = [10**9] * n
            k = rng.randint(1, 5)
        elif kind == "own":
            s = rng.sample(range(1, 10**9), n)
            k = 1
        else:
            names = [rng.randint(1, 10**9) for _ in range(max(1, n // 8))]
            s = [rng.choice(names) for _ in range(n)]
            k = rng.randint(1, 6)
    print(n, k)
    print(*s)
    print(*w)
