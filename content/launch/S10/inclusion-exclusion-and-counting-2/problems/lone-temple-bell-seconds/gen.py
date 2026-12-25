import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("dense", "chain", "coprime", "mixed", "late"):
    T = rng.randint(1, 300)
    k = rng.randint(1, 6)
    if kind == "dense":
        ps = rng.sample(range(1, 13), k)
    elif kind == "chain":
        ps = rng.sample([1, 2, 4, 8, 16, 32, 64], k)
    elif kind == "coprime":
        ps = rng.sample([2, 3, 5, 7, 11, 13], k)
    elif kind == "late":
        T = rng.randint(1, 20)
        ps = rng.sample(range(10, 41), k)
    else:
        ps = rng.sample(range(2, 61), k)
else:
    T = 10**12 - rng.randint(0, 1000)
    k = 15
    if kind == "small":
        ps = rng.sample(range(2, 40), k)
    elif kind == "huge":
        ps = rng.sample(range(10**9 - 500, 10**9 + 1), k)
    elif kind == "divisors":
        ps = rng.sample([d for d in range(1, 2000) if 2520 % d == 0 or 5040 % d == 0], k)
    elif kind == "one":
        ps = [1] + rng.sample(range(2, 500), k - 1)
    else:
        ps = rng.sample(range(100, 100000), k)
print(k, T)
print(*ps)
