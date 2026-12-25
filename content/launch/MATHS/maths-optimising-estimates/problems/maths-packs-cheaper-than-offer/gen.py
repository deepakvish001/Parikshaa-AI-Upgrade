import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
M = 10**9


def one():
    if kind == "tiny":
        return rng.randint(1, 6), rng.randint(1, 6)
    if kind == "multiples":
        k = rng.randint(1, 10**8)
        a, b = rng.choice([(1, 3), (2, 3), (3, 7), (1, 1), (5, 2)])
        return a * k, b * k
    if kind == "close":
        k = M - rng.randint(0, 6)
        return k - 1, k
    if kind == "large":
        return rng.randint(1, M), rng.randint(1, M)
    if kind == "wide":
        return rng.choice([(1, M), (M, 1), (M, M), (M - 1, M), (M, M - 1), (1, 1)])
    return rng.randint(M - 1000, M), rng.randint(M - 1000, M)


print(n, q)
for _ in range(n + q):
    print(*one())
