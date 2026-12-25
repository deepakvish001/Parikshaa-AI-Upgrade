import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = 10**18


def short():
    return rng.choice([1, 9, 90, 99, 999, rng.randint(1, 3000), rng.randint(1, 100000)])


if kind == "small":
    lo = rng.randint(1, 500)
    hi = lo + rng.randint(0, 2500)
    k = short()
    m = rng.randint(1, 12)
elif kind == "longk":
    lo = rng.randint(1, 100)
    hi = lo + rng.randint(0, 1500)
    k = rng.choice([10**18, 999999999999999999, rng.randint(1, top), 10**12 - 1])
    m = rng.randint(2, 9)
elif kind == "large":
    a, b = rng.randint(1, top), rng.randint(1, top)
    lo, hi = min(a, b), max(a, b)
    k = rng.randint(1, top)
    m = rng.randint(2, 30)
else:
    lo = rng.randint(1, 1000)
    hi = top - A[0] % 3
    k = [top, top - 1, 1, 99999999999999999, 500000000000000000, 111111111111111111][A[2]]
    m = [2, 9, 10, 100, 7, 3][A[2]]
print(lo, hi, k, m)
