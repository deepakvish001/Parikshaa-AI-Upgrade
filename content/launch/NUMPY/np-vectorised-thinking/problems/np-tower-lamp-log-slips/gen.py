import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = top if kind in ("big", "one", "tiny") else rng.randint(1, top)
    if kind == "one":
        c = rng.randint(1, 9)
        a = [c] * n
        k = rng.choice([1, 7, n])
    elif kind == "tiny":
        a = [(i % 2) * 3 + 2 for i in range(n)]
        k = 1
    else:
        pool = [0, 1, 2] if kind == "small" else list(range(10))
        a = []
        while len(a) < n:
            a += [rng.choice(pool)] * rng.randint(1, 5 if kind == "small" else 30)
        a = a[:n]
        k = rng.randint(1, 4 if kind == "small" else 12)
    print(n, k)
    print(*a)
