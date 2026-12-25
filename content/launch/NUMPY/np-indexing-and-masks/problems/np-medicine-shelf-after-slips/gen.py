import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = size if kind == "big" else rng.randint(1, size)
    k = size if kind == "big" else rng.randint(1, size * 2)
    cap = 1000000 if kind == "big" else rng.randint(0, 20)
    step = 1000000 if kind == "big" else 15
    stock = [rng.randint(0, cap) for _ in range(n)]
    if kind == "one":
        med = [rng.randrange(n)] * k
    elif kind == "once":
        k = rng.randint(1, n)
        med = rng.sample(range(n), k)
    else:
        med = [rng.randrange(n) for _ in range(k)]
    qty = [rng.randint(-step, step) for _ in range(k)]
    if kind == "swing":
        cap = 10
        stock = [rng.randint(0, 10) for _ in range(n)]
        qty = [rng.choice([-30, 30, -5, 5]) for _ in range(k)]
    print(n, k, cap)
    print(*stock)
    print(*med)
    print(*qty)
