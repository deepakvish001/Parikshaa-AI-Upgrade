import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "small":
    v = [rng.randint(0, 3) for _ in range(n)]
elif kind == "long":
    v = []
    x = 0
    for i in range(n):
        if rng.random() < (0.3 if n <= 50 else 0.0003):
            x = rng.randint(0, 5)
        x += rng.randint(1, 3)
        v.append(x)
elif kind == "one":
    v = list(range(n))
elif kind == "down":
    v = [n - i for i in range(n)]
    for i in range(n // 7):
        v[rng.randrange(n)] = rng.randint(0, n)
elif kind == "teeth":
    w = rng.randint(2, 6) if n <= 50 else rng.randint(50, 500)
    v = [i % w for i in range(n)]
else:
    v = [rng.randint(0, 10**6) for _ in range(n)]
print(n, q)
print(*v)
for _ in range(q):
    if kind in ("one", "long") and n > 100:
        l = rng.randint(1, n // 3)
        r = rng.randint(n - n // 3, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
    print(min(l, r), max(l, r))
