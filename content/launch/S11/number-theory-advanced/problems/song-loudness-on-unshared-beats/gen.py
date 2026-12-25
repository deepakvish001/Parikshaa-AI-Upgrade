import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
def prime(x):
    while x < 2 or any(x % q == 0 for q in range(2, int(x**0.5) + 1)):
        x += 1
    return x
many = [223092870, 510510, 9699690, 446185740, 892371480]
n = rng.randint(1, hi)
k = rng.randint(1, 8 if hi <= 1000 else 2000)
if kind == "small":
    m = rng.randint(1, 60)
elif kind == "one":
    m = 1
elif kind == "primorial":
    m = rng.choice([2, 6, 30, 210, 2310, 30030] + many)
elif kind == "power":
    m = rng.choice([2, 3, 5, 7]) ** rng.randint(1, 9)
elif kind == "bigprime":
    m = rng.choice([2, 3, 6, 1]) * prime(rng.randint(5, 60 if hi <= 1000 else 10**8))
elif kind == "many":
    m = rng.choice(many)
    n = rng.randint(hi // 2, hi)
    k = rng.randint(1990, 2000)
elif kind == "prime":
    m = prime(rng.randint(9 * 10**8, 99 * 10**7))
    n = rng.randint(hi // 2, hi)
    k = 2000
else:
    m = rng.randint(1, 10**9)
if kind == "edge":
    n = hi - rng.randint(0, 3)
    k = rng.choice([1999, 2000])
    m = rng.choice(many)
if kind == "nearmod":
    n = 998244353 * rng.randint(1, 10**9) + rng.randint(0, 5)
    m = rng.choice(many + [2, 30])
print(n, m, k)
