import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, mode = A[1], A[2], A[3]
if kind == "chain":
    p = list(range(1, n))
elif kind == "star":
    p = [1] * (n - 1)
elif kind == "binary":
    p = [i // 2 for i in range(2, n + 1)]
elif kind == "broom":
    half = n // 2
    p = [i - 1 if i <= half else max(1, half) for i in range(2, n + 1)]
elif kind == "comb":
    p = []
    spine = 1
    for i in range(2, n + 1):
        p.append(spine)
        if i % 4 == 0:
            spine = i
elif kind == "stars":
    hubs = max(1, int(n ** 0.5))
    p = [1 if i <= hubs + 1 else rng.randint(2, hubs + 1) for i in range(2, n + 1)]
elif kind == "bushy":
    p = [rng.randint(1, max(1, (i - 1) // 4)) for i in range(2, n + 1)]
else:
    p = [rng.randint(max(1, i - mode_width), i - 1) if (mode_width := rng.choice([1, 3, n])) else 1 for i in range(2, n + 1)]
if mode == "zero":
    k = 0
elif mode == "one":
    k = min(1, n - 1)
elif mode == "all":
    k = n - 1
elif mode == "most":
    k = max(0, n - 2)
elif mode == "few":
    k = min(n - 1, rng.randint(1, 3))
else:
    k = rng.randint(0, n - 1) if mode == "any" else min(n - 1, int(n ** 0.5))
print(n, k)
if n > 1:
    print(*p)
