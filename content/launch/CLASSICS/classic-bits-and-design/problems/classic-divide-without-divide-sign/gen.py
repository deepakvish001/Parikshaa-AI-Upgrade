import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
LO, HI = -2**31, 2**31 - 1
def pick():
    if kind == "small":
        return rng.randint(-50, 50), rng.choice([-1, 1]) * rng.randint(1, 9)
    if kind == "any":
        return rng.randint(LO, HI), rng.choice([-1, 1]) * rng.randint(1, rng.choice([10, 10**5, HI]))
    if kind == "exact":
        b = rng.choice([-1, 1]) * rng.randint(1, 1000)
        q = rng.randint(-10**6, 10**6)
        return q * b + rng.choice([-1, 0, 1]), b
    if kind == "power":
        return rng.choice([LO, HI, LO + 1]), rng.choice([-1, 1]) << rng.randint(0, 30)
    if kind == "edge":
        return rng.choice([LO, HI, LO + 1, 0, -1, 1]), rng.choice([LO, HI, -1, 1, 2, -2, 3])
    return rng.choice([LO, HI, LO + 1]), rng.choice([-1, 1, 2, -3])
print(t)
for _ in range(t):
    print(*pick())
