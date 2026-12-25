import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    if kind == "small":
        d, p = rng.randint(1, max(1, n // 2 + 1)), rng.randint(1, 20)
    elif kind == "equal":
        d, p = rng.randint(1, 4), 5
    elif kind == "one":
        d, p = 1, rng.randint(1, 9)
    elif kind == "falling":
        d, p = max(1, (n - i + 1) // 2), rng.randint(1, 30)
    elif kind == "nested":
        d, p = (3, rng.randint(1, 5)) if i < n // 2 else (1, rng.randint(6, 30)) if i % 2 else (n, rng.randint(1, 5))
    elif kind == "big":
        d, p = rng.randint(1, n), rng.randint(1, 10**6)
    elif kind == "full":
        d, p = 10**9 - i, 10**6
    elif kind == "squeeze":
        d, p = rng.randint(1, max(1, n // 20)), rng.randint(1, 10**6)
    elif kind == "rising":
        d, p = n // 2 + 1, i + 1
    else:
        d, p = max(1, (n - i) // 2), min(10**6, i + 1)
    print(d, p)
