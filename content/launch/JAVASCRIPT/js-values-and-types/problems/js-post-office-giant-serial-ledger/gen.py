import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
L = 2 ** 53 - 1
def one():
    if kind == "edge":
        return rng.choice([L, -L, L + 1, -L - 1, L + 2, -L - 2, L - 1, 1, 0])
    if kind == "neg":
        return -rng.randint(1, 10 ** rng.randint(1, 30) - 1)
    if kind == "small":
        return rng.randint(-20, 20)
    if kind == "big":
        return rng.randint(10 ** 29, 10 ** 30 - 1) * rng.choice([1, -1])
    if kind == "cancel":
        return rng.choice([10 ** 29 + 1, -(10 ** 29), 3, -2])
    return rng.randint(-(10 ** 18), 10 ** 18)
print(n)
print(*[one() for _ in range(n)])
