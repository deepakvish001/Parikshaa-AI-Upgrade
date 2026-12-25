import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def one(i):
    if kind == "small":
        return rng.randint(0, 2 * q)
    if kind == "zero":
        return 0
    if kind == "edge":
        return max(0, 2 * i + rng.randint(-2, 2))
    if kind == "rem":
        return rng.choice([19, 20, 21, 22, 49, 50, 70, 71])
    if kind == "mixed":
        return rng.choice([0, 1, rng.randint(0, 100), 1000000])
    if kind == "max":
        return 1000000
    return rng.randint(0, 1000000)
print(*[one(i) for i in range(q)])
