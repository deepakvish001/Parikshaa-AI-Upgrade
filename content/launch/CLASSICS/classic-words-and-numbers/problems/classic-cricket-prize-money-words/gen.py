import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]

def group():
    return rng.choice([0, 0, 1, rng.randint(1, 19), rng.randint(1, 9) * 100, rng.randint(1, 9) * 10, rng.randint(1, 999)])

def number():
    if kind == "small":
        return rng.randint(0, 120)
    if kind == "teens":
        return sum((rng.randint(10, 19) + 100 * rng.randint(0, 9)) * 1000**k for k in range(rng.randint(1, 4)))
    if kind == "zeros":
        return rng.choice([0, 1, 10, 100]) * 1000 ** rng.randint(0, 3) + rng.choice([0, 0, 1, 1000, 1000000])
    if kind == "large":
        return rng.randint(9 * 10**11, 10**12 - 1)
    if kind == "full":
        return rng.randint(10**8, 10**12 - 1)
    return sum(group() * 1000**k for k in range(4))

print(q)
for _ in range(q):
    print(min(number(), 10**12 - 1))
