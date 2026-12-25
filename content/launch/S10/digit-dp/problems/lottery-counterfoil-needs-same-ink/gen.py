import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
top = 10**18
n = {"tiny": rng.randint(1, 30), "small": rng.randint(1, 3000), "mid": rng.randint(1000, 30000), "nines": 10 ** rng.randint(1, 4) - 1,
     "big": rng.randint(10**17, top), "max": top, "nine18": top - 1}[A[2]]
k = rng.randint(1, 30)
if kind == "one":
    k = 1
if kind in ("high", "flat"):
    k = rng.randint(23, 30)
if kind == "nine":
    k = 9
if kind == "ten":
    k = rng.choice([10, 20, 30])
w = arr(10, 0, 9)
if kind in ("two", "flat"):
    w = [rng.choice([0, 1]) for _ in range(10)]
if kind == "seven":
    w = [6, 2, 5, 5, 4, 5, 6, 3, 7, 6]
if kind == "same":
    w = [rng.randint(0, 9)] * 10
if kind == "zero":
    w = [rng.randint(1, 9)] + [0] * 9
print(n, k)
print(*w)
