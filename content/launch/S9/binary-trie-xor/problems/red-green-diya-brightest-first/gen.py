import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 2**30
if kind == "tiny":
    r = arr(n, 0, 7)
    g = arr(n, 0, 7)
elif kind == "small":
    r = arr(n, 0, 63)
    g = arr(n, 0, 63)
elif kind == "big":
    r = arr(n, 0, top - 1)
    g = arr(n, 0, top - 1)
elif kind == "bright":
    r = [rng.randrange(1000) for _ in range(n)]
    g = [top - 1 - rng.randrange(1000) for _ in range(n)]
elif kind == "same":
    x = rng.randrange(top)
    r = [x] * n
    g = [rng.choice([x, x ^ (top - 1)]) for _ in range(n)]
elif kind == "equal":
    r = arr(n, 0, top - 1)
    g = r[:]
    rng.shuffle(g)
elif kind == "mirror":
    r = arr(n, 0, top - 1)
    g = [x ^ (top - 1) ^ rng.randrange(4) for x in r]
    rng.shuffle(g)
elif kind == "low":
    base = rng.randrange(top - 70000)
    r = [base + rng.randrange(65536) for _ in range(n)]
    g = [base + rng.randrange(65536) for _ in range(n)]
else:
    values = arr(4, 0, 31)
    r = [rng.choice(values) for _ in range(n)]
    g = [rng.choice(values) for _ in range(n)]
print(n)
print(*r)
print(*g)
