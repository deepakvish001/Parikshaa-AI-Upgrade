import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
m = min(m, n)
if kind == "random":
    bar = arr(n, 0, 50)
    die = arr(m, 0, 50)
elif kind == "small":
    bar = arr(n, 0, 3)
    die = arr(m, 0, 3)
elif kind == "planted":
    die = [rng.choice([0, rng.randrange(1, 21)]) for _ in range(m)]
    bar = arr(n, 1, 50)
    for _ in range(3):
        at = rng.randrange(0, n - m + 1)
        depth = rng.randrange(-0, 30)
        for j in range(m):
            if die[j]:
                bar[at + j] = die[j] + depth if rng.random() < 0.9 else 0
elif kind == "near":
    die = [10 + (j % 2) for j in range(m)]
    bar = [20 + (i % 2) for i in range(n)]
    for _ in range(max(1, n // (2 * m))):
        i = rng.randrange(n)
        bar[i] += rng.choice([-1, 1])
elif kind == "periodic":
    base = arr(rng.randrange(1, 5), 1, 4)
    bar = [base[i % len(base)] + 3 for i in range(n)]
    die = [base[j % len(base)] if rng.random() < 0.8 else 0 for j in range(m)]
elif kind == "blank":
    bar = arr(n, 0, 50)
    die = [0] * m
elif kind == "scratched":
    bar = [0 if rng.random() < 0.8 else rng.randrange(1, 4) for _ in range(n)]
    die = arr(m, 1, 3)
elif kind == "flat":
    bar = [50] * n
    die = [1] * m
elif kind == "last":
    bar = [1] * n
    die = [1] * m
    die[-1] = 2
    die[-2] = 1
elif kind == "ramp":
    bar = [1 + i * 50 // n for i in range(n)]
    die = [1 + j * 50 // n for j in range(m)]
else:
    die = [1] * (m // 2) + [0] * (m % 2) + [50] * (m // 2)
    bar = arr(n, 1, 1)
    for i in range(0, n, m):
        for j in range(m):
            if i + j < n:
                bar[i + j] = 1 if j < m // 2 else 50
print(n, m)
print(*bar)
print(*die)
