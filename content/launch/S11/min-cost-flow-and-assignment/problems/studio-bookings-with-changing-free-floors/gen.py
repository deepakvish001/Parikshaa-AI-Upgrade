import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


d, k, kind = A[1], A[2], A[3]
top, fees = 3, 20
if kind in ("big", "bigwave", "bigshort", "bigflat", "bigfee"):
    top, fees = 10, 10**6
if kind == "one":
    top = 1
c = arr(d, 0, top)
if kind in ("flat", "bigflat"):
    c = [top] * d
if kind == "rise":
    c = sorted(c)
if kind == "fall":
    c = sorted(c, reverse=True)
if kind in ("wave", "bigwave"):
    c = [top if i % 2 == 0 else 1 for i in range(d)]
if kind == "bigfee":
    c = [10] * d
if kind == "shut":
    c[rng.randrange(d)] = 0
print(d, k)
print(*c)
for i in range(k):
    l = rng.randint(1, d)
    r = rng.randint(l, d)
    if kind == "bigshort":
        r = min(d, l + rng.randint(0, 8))
    fee = rng.randint(1, fees)
    if kind == "perday":
        fee = (r - l + 1) * 5 + rng.randint(0, 3)
    if kind == "bigfee":
        fee = 10**6 - rng.randint(0, 3)
    print(l, r, fee)
