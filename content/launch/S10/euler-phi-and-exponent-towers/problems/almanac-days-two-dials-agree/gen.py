import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    m = rng.randint(1, 30); a = rng.randint(0, 40); c = rng.randint(0, m - 1); N = rng.randint(1, 500)
elif kind == "tail":
    p = rng.choice([2, 3])
    m = p ** rng.randint(3, 7) * rng.choice([1, 5, 7])
    a = p * rng.choice([1, 1, 3, 5]); c = rng.randint(0, m - 1) if rng.random() < 0.5 else 0
    N = rng.choice([rng.randint(1, 8), rng.randint(100, 3000)])
elif kind == "hit":
    m = rng.randint(2, 200); a = rng.randint(2, 200); n = rng.randint(1, 9)
    c = (pow(a, n, m) - n) % m; N = rng.choice([n, max(1, n - 1), n + rng.randint(0, 2000)])
elif kind == "one":
    m = rng.randint(1, 50); a = rng.choice([0, 1, m, m - 1, m + 1]); c = rng.randint(0, m - 1); N = rng.randint(1, 600)
elif kind == "prime":
    m = rng.choice([999983, 999979]); a = rng.choice([2, 3, 5, 7, 123456789]); c = rng.randint(0, m - 1); N = rng.randint(10**14, 10**15)
elif kind == "power":
    m = rng.choice([524288, 531441, 390625, 1000000]); a = rng.choice([2, 3, 5, 10, 6, 20, 999999999]); c = rng.randint(0, m - 1); N = 10**15
elif kind == "all":
    m = rng.choice([10**6, 999983, 1]); a = rng.choice([1, 0]); c = rng.choice([0, m - 1]); N = 10**15
else:
    m = rng.randint(500000, 10**6); a = rng.randint(2, 10**9); c = rng.randint(0, m - 1); N = rng.randint(10**14, 10**15)
print(a, m, c, N)
