import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n, q = A[1], A[2], A[3]
r = int(n ** 0.5)
D = rng.randint(1, n)
if kind == "rand":
    mint = arr(n, 1, max(1, min(n, rng.randint(2, 6))))
elif kind == "two":
    mint = arr(n, 1, min(2, n))
    D = max(1, n // 2)
elif kind == "one":
    mint = [1] * n
    D = rng.choice([n, max(1, n // 2), 1]) if n < 100 else n
elif kind == "star":
    mint = [1] * (n // 2) + [2 + i % max(1, n - 1) for i in range(n - n // 2)]
    mint = [min(m, n) for m in mint]
    rng.shuffle(mint)
    D = rng.randint(max(1, n // 2), n)
elif kind == "thr":
    size = max(1, r if n < 100 else 150)
    mint = []
    m = 1
    while len(mint) < n:
        mint += [m] * min(size + m % 2, n - len(mint))
        m += 1
    rng.shuffle(mint)
    D = rng.randint(max(1, n // 3), n)
elif kind == "many":
    groups = max(1, r if n < 100 else 200)
    mint = [1 + i % groups for i in range(n)]
    rng.shuffle(mint)
elif kind == "tight":
    mint = arr(n, 1, min(3, n))
    D = rng.randint(1, min(n, 3))
elif kind == "runs":
    mint = []
    while len(mint) < n:
        mint += [rng.randint(1, min(n, 4))] * min(rng.randint(1, max(1, n // 4)), n - len(mint))
else:
    mint = perm(n)
ids = sorted(set(mint))
top = sorted(ids, key=mint.count)[-200:] if n < 5000 else None
if top is None:
    size = {}
    for m in mint:
        size[m] = size.get(m, 0) + 1
    top = sorted(ids, key=size.get)[-200:]
print(n, q, D)
print(*mint)
for i in range(q):
    if kind == "star":
        a, b = 1, rng.choice(ids)
        if i % 2:
            a, b = b, a
        if i % 50 == 0:
            a, b = 1, 1
    elif kind in ("two", "one", "many", "thr"):
        a, b = rng.choice(top), rng.choice(top)
    else:
        a = rng.choice(ids) if rng.random() < 0.9 else rng.randint(1, n)
        b = a if rng.random() < 0.25 else rng.choice(ids)
    print(a, b)
