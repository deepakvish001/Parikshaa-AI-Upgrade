import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def number(w):
    return "".join(str(rng.randint(0, 9)) for _ in range(w))


if kind == "small":
    w = rng.randint(1, 4)
    a, b = number(w), number(w)
    lo, hi = min(a, b), max(a, b)
elif kind == "pal":
    w = rng.randint(2, 4)
    a = number((w + 1) // 2)
    p = a + a[: w // 2][::-1]
    q = number(w)
    lo, hi = min(p, q), max(p, q)
elif kind == "near":
    w = rng.randint(2, 6)
    x = rng.randint(0, 10**w - 200)
    lo, hi = str(x).zfill(w), str(x + rng.randint(0, 199)).zfill(w)
elif kind == "one":
    w = rng.randint(1, 5)
    lo = hi = number(w)
elif kind == "large":
    w = A[2]
    a, b = number(w), number(w)
    lo, hi = min(a, b), max(a, b)
else:
    w = A[2]
    lo = "0" * (w - 1) + "1"
    hi = "9" * (w - 1) + str(rng.randint(5, 8))
print(lo)
print(hi)
