import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
if kind == "small":
    d = rng.randint(0, 4)
    w = arr(n, 1, 9)
elif kind == "two":
    d = rng.randint(0, 2)
    w = [rng.choice([1, 9]) for _ in range(n)]
elif kind == "spike":
    # mostly level, now and then a very heavy or very light bag
    d = 3
    w = [rng.randint(100, 103) for _ in range(n)]
    for i in range(rng.randint(0, 4), n, rng.randint(2, 6)):
        w[i] = rng.choice([1, 200])
elif kind == "all":
    d = 10**6
    w = arr(n, 1, 10**6)
elif kind == "level":
    d = 0
    w = [10**6] * n
elif kind == "ramp":
    d = n // 2
    w = list(range(1, n + 1))
    if rng.random() < 0.5:
        w.reverse()
elif kind == "rare":
    d = 5
    w = [500 + rng.randint(0, 5) for _ in range(n)]
    for i in range(1000, n, 5000):
        w[i] = rng.choice([1, 10**6])
else:
    d = rng.randint(0, 10**6)
    w = arr(n, 1, 10**6)
print(n, d)
print(*w)
