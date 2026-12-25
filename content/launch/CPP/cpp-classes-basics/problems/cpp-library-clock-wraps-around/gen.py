import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = 10**12


def one():
    if kind == "plain":
        return [rng.randint(0, 23), rng.randint(0, 59), rng.randint(0, 23), rng.randint(0, 59), rng.randint(0, 100)]
    if kind == "negative":
        return [rng.randint(-50, 0), rng.randint(-200, 0), rng.randint(-50, 0), rng.randint(-200, 0), rng.randint(-3000, 0)]
    if kind == "edge":
        return [rng.choice([0, 23, 24, -24, -1]), rng.choice([0, 59, 60, -60, -1]), rng.choice([0, 23, 24]), rng.choice([0, 59, -1]), rng.choice([0, 1, -1, 1440, -1440])]
    if kind == "big":
        return [rng.choice([-1, 1]) * rng.randint(big - 1000, big) for _ in range(5)]
    if kind == "same":
        h, m = rng.randint(0, 23), rng.randint(0, 59)
        return [h, m, h - 24, m, rng.randint(-10, 10)]
    return [rng.randint(-big, big) if rng.randint(0, 1) else rng.randint(-100, 100) for _ in range(5)]


print(q)
for _ in range(q):
    print(*one())
