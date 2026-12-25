import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    k = rng.randint(1, 4)
    lo = rng.randint(1, 8)
    hi = lo + rng.randint(0, 14)
    w = rng.randint(k * lo, k * hi)
elif kind == "multi":
    g = rng.randint(2, 6)
    k = rng.randint(1, 4)
    lo = rng.randint(1, 12)
    hi = lo + rng.randint(0, 18)
    w = g * rng.randint(1, 4 * hi // g + 1)
elif kind == "out":
    k = rng.randint(1, 4)
    lo = rng.randint(2, 8)
    hi = lo + rng.randint(0, 5)
    w = rng.choice([max(1, k * lo - rng.randint(1, 3)), k * hi + rng.randint(1, 3)])
elif kind == "smooth":
    k, lo, hi, w = 100000, 1, 10**9, 963761198400
elif kind == "prime":
    k, lo, hi, w = 100000, 1, 10**9, 999999999989
elif kind == "tight":
    k = 99991
    lo = hi = 9999991
    w = k * lo
elif kind == "low":
    k, lo, hi, w = 100000, 9000000, 10**9, 10**12
elif kind == "none":
    k, lo, hi, w = 1000, 1, 999999999, 10**12
elif kind == "twoprime":
    k, lo, hi, w = 2, 1, 10**9, 2 * 999999937
elif kind == "onesack":
    k, lo, hi, w = 1, 1, 10**9, 999999937
elif kind == "nofit":
    k, lo, hi, w = 100000, 10**9, 10**9, 999999999999
else:
    k = rng.randint(1, 100000)
    lo = rng.randint(1, 1000)
    hi = rng.randint(10**8, 10**9)
    w = rng.randint(k * lo, min(10**12, k * hi))
print(w, k, lo, hi)
