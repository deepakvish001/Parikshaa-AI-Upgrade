import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]


def fit(a, b):
    want = sum(a) % n
    for i in rng.sample(range(m), m):
        b[i] = (b[i] + want - sum(b)) % n
        break
    return b


if kind == "random":
    a = arr(m, 0, n - 1)
    b = fit(a, arr(m, 0, n - 1))
elif kind == "any":
    a = arr(m, 0, n - 1)
    b = arr(m, 0, n - 1)
elif kind == "off":
    a = arr(m, 0, n - 1)
    b = fit(a, arr(m, 0, n - 1))
    b[0] = (b[0] + 1) % n
elif kind == "same":
    a = arr(m, 0, n - 1)
    b = a[:]
    rng.shuffle(b)
elif kind == "two":
    p, q = rng.randrange(n), rng.randrange(n)
    a = [rng.choice([p, q]) for _ in range(m)]
    b = fit(a, [rng.choice([p, q]) for _ in range(m)])
elif kind == "seam":
    w = max(1, n // 10)
    a = [n - 1 - rng.randrange(w) for _ in range(m)]
    b = fit(a, [rng.randrange(w) for _ in range(m)])
elif kind == "seamback":
    w = max(1, n // 10)
    a = [rng.randrange(w) for _ in range(m)]
    b = fit(a, [n - 1 - rng.randrange(w) for _ in range(m)])
elif kind == "far":
    w = max(1, n // 1000)
    a = [rng.randrange(w) for _ in range(m)]
    b = fit(a, [n // 2 - rng.randrange(w) for _ in range(m)])
elif kind == "heap":
    a = [n - 1] * m
    b = fit(a, arr(m, 0, n - 1))
elif kind == "spread":
    step = max(1, n // m)
    a = [(i * step) % n for i in range(m)]
    rng.shuffle(a)
    b = fit(a, [(i * step + step // 2) % n for i in range(m)])
print(n, m)
print(*a)
print(*b)
