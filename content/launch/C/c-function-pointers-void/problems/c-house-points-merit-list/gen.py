import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rolls = rng.sample(range(1, max(3 * n, 20) if kind != "bigroll" else 1000001), n)
lo, hi = -2147483648, 2147483647
def one():
    if kind == "ties":
        return rng.randint(-1, 1)
    if kind == "same":
        return 7
    if kind == "far":
        return rng.choice([lo, hi, 0, lo + 1, hi - 1, -2000000000, 2000000000])
    if kind == "near":
        return 2000000000 + rng.randint(0, 5)
    if kind == "neg":
        return lo + rng.randint(0, 3)
    return rng.randint(lo, hi)
print(n)
for r in rolls:
    print(r, one())
