import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t, hi = (A[2], A[3]) if kind != "fix" else (0, 0)
if kind == "fix":
    print((len(A) - 2) // 2)
    for i in range(2, len(A), 2):
        print(A[i], A[i + 1])
    t = 0
else:
    print(t)
for i in range(t):
    if kind == "small":
        n = rng.randint(1, hi)
        r = rng.randint(1, max(1, n // 2))
    elif kind == "one":
        n, r = rng.randint(1, hi), 1
    elif kind == "edge":
        n = rng.randint(2, hi)
        r = max(1, n + rng.randint(-2, 1))
    elif kind == "pent":
        r = rng.randint(1, 4)
        k = rng.randint(1, 6)
        g = k * (3 * k + rng.choice([-1, 1])) // 2
        n = max(1, min(hi, g * (r + 1) + rng.randint(-1, 1)))
    elif kind == "big":
        n, r = hi - rng.randint(0, 50), rng.choice([1, 2, 3, rng.randint(1, 100), 20000])
    else:
        n, r = hi, rng.randint(1, 3)
    print(n, r)
