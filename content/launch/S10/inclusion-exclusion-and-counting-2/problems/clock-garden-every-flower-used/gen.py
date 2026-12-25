import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "odd", "even", "tight", "over", "two"):
    n = rng.randint(3, 9)
    k = rng.randint(1, 4)
    if kind == "odd":
        n = rng.choice([3, 5, 7, 9])
    elif kind == "even":
        n = rng.choice([4, 6, 8])
    elif kind == "tight":
        n = rng.randint(3, 6)
        k = n
    elif kind == "over":
        n = rng.randint(3, 5)
        k = n + rng.randint(1, 2)
    elif kind == "two":
        k = 2
else:
    k = 100000 - rng.randint(0, 20)
    if kind == "huge":
        n = 10**12 - rng.randint(0, 1000)
    elif kind == "wrap":
        n = (10**9 + 7) * rng.randint(1, 900) + rng.randint(0, 5)
    elif kind == "few":
        n, k = 10**12 - rng.randint(0, 5), rng.randint(3, 50)
    elif kind == "near":
        n = k + rng.randint(0, 3)
    else:
        n = 10**6 + rng.randint(0, 9)
print(n, k)
