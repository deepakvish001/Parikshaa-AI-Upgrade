import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = (1 << 30) - 1
a = []
if kind == "random":
    a = arr(n, 0, big)
elif kind == "tiny":
    a = arr(n, 0, 7)
elif kind == "low":
    a = arr(n, 0, 255)
elif kind == "powers":
    a = [1 << (i % 30) for i in range(n)]
elif kind == "powersrev":
    a = [1 << (29 - i % 30) for i in range(n)]
elif kind == "same":
    a = [rng.randint(1, big)] * n
elif kind == "zeros":
    a = [0] * n
    for _ in range(min(n, 5)):
        a[rng.randrange(n)] = rng.randint(1, big)
elif kind == "span":
    base = [rng.randint(1, big) for _ in range(6)]
    for _ in range(n):
        x = 0
        for b in base:
            if rng.random() < 0.5:
                x ^= b
        a.append(x)
elif kind == "chain":
    a = [(1 << (i % 30 + 1)) - 1 for i in range(n)]
elif kind == "high":
    a = [(1 << 29) | rng.randint(0, 3000) for _ in range(n)]
elif kind == "oldfull":
    a = [1 << i for i in range(min(n, 30))]
    a += [rng.choice([1, 2, 3, 1 << 29]) for _ in range(n - len(a))]
else:
    a = [big ^ (1 << rng.randrange(30)) for _ in range(n)]
print(n)
print(*a)
