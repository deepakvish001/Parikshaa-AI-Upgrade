import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
import math
if kind == "small":
    L = rng.randint(1, 120)
    k = rng.choice([1, 2, L, rng.randint(1, L)])
    k = min(k, L)
    lo = rng.randint(1, 100)
    hi = lo + rng.randint(0, 200)
elif kind == "rich":
    L = rng.choice([12, 24, 36, 60, 120, 180])
    k = rng.randint(1, L)
    lo = rng.randint(1, 40)
    hi = lo + rng.randint(0, 400)
else:
    top = 10**12
    if kind == "composite":
        L = 963761198400
    elif kind == "prime":
        L = 999999999989
    elif kind == "two":
        L = 2**39
    elif kind == "semi":
        L = 999983 * 999979
    elif kind == "square":
        L = 999983 ** 2
    elif kind == "primorial":
        L = 2 * 3 * 5 * 7 * 11 * 13 * 17 * 19 * 23 * 29 * 31
    else:
        L = rng.randint(10**11, top)
    k = rng.choice([2, 3, rng.randint(1, 1000), rng.randint(1, L), L // rng.choice([2, 3, 5])])
    if A[2] == "full":
        lo, hi = 1, top
    else:
        lo = rng.randint(1, top // 2)
        hi = rng.randint(top // 2 + 1, top)
    k = max(1, min(k, L))
print(L, k, lo, hi)
