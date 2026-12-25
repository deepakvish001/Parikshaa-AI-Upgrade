import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
kind = A[1]
def one():
    if kind == "small":
        return rng.randint(1, 60), rng.randint(1, 60)
    if kind == "shared":
        p = rng.choice([2, 3, 5])
        n = p ** rng.randint(1, 4) * rng.choice([1, 1, 3, 7])
        return n, p ** rng.randint(1, 3) * rng.choice([1, 1, 5, 11])
    if kind == "power":
        p = rng.choice([3, 5, 7, 11])
        n = p ** rng.randint(2, 3 if p < 7 else 2) * rng.choice([1, 2, 4])
        return n, rng.choice([1, p - 1, p + 1, p * p - 1, p * p + 1, 10, 18, 19])
    if kind == "two":
        return 2 ** rng.randint(1, 8), rng.randint(1, 40)
    if kind == "edge":
        n = rng.randint(1, 40)
        return n, rng.choice([1, n, n + 1, max(1, n - 1), 2 * n])
    if kind == "big":
        return rng.randint(10**11, 10**12), rng.randint(1, 10**12)
    if kind == "prime":
        return rng.choice([999999999989, 999999999961, 999999999959]), rng.choice([2, rng.randint(2, 10**12), 999999999988])
    if kind == "many":
        return rng.choice([963761198400, 735134400, 897612484800]), rng.choice([1, 13 * 17 * 19 * 23, rng.randint(10**11, 10**12) * 1, 101])
    if kind == "deep":
        return rng.choice([2**39, 3**25, 5**17, 2**20 * 3**12]), rng.choice([2, 3, 5, 6, 7, 10, 10**12 - 1, 1 + 3**20])
    if kind == "square":
        p = rng.choice([999983, 999979, 1000003 - 24])
        p = rng.choice([999983, 999979])
        return p * p, rng.choice([2, 3, p - 1, p + 1, p * 3 + 1])
    return rng.randint(1, 3000), rng.randint(1, 10**12)
t = rng.randint(1, 5) if len(A) < 3 else A[2]
print(t)
for _ in range(t):
    print(*one())
