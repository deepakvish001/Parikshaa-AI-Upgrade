import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, K, kind = A
M = 998244353
if kind == "equal":
    a = [rng.randint(1, 10**9)] * n
elif kind == "one":
    a = [1] * n
elif kind == "inc":
    base = rng.randint(1, 10**9 - n)
    a = [base + i for i in range(n)]
elif kind == "dec":
    base = rng.randint(n + 1, 10**9)
    a = [base - i for i in range(n)]
elif kind == "saw":
    step = rng.randint(2, 6) if n < 100 else max(2, K // 2 + 1)
    a = [10**9 - 1000000 + (i % step) for i in range(n)]
elif kind == "fall":
    step = max(2, 2 * K + 1) if K < n // 4 else max(2, n // 3)
    a = [step - i % step for i in range(n)]
elif kind == "mod":
    a = [rng.choice([M - 1, M, M + 1, M + 2, 1, 2, 3, 500000000, 10**9, M + 100000]) for _ in range(n)]
elif kind == "two":
    a = [rng.choice([3, 7]) for _ in range(n)]
elif kind == "peak":
    a = [rng.randint(1, 5) for _ in range(n)]
    for _ in range(max(1, n // 1000)):
        a[rng.randrange(n)] = rng.randint(10**8, 10**9)
elif kind == "valley":
    a = [abs(n // 2 - i) + 1 for i in range(n)]
elif kind == "big":
    a = [rng.randint(10**9 - 100, 10**9) for _ in range(n)]
elif kind == "small":
    a = [rng.randint(1, 5) for _ in range(n)]
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n, K)
print(*a)
