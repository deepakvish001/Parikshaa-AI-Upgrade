import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, k, kind = A[1], A[2], A[3], A[4]
if kind == "one":
    c = [1] * m
elif kind == "few":
    c = arr(m, 1, 3)
elif kind == "prime":
    # shade counts around the modulus: some of them are 0 modulo it
    c = [rng.choice([998244352, 998244353, 998244354]) for _ in range(m)]
elif kind == "peak":
    c = [1] * m
    c[rng.randrange(m)] = 10**9
else:
    c = arr(m, 10**9 - 1000, 10**9) if kind == "top" else arr(m, 1, 10**9)
print(n, m, k)
print(*c)
