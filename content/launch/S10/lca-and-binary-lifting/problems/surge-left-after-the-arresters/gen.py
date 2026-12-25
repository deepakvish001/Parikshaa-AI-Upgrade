import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, q, kind, mode = A[1], A[2], A[3], A[4]
print(n, q)
if n > 1:
    print(*parents(n, kind))
BIG = 10**9
if mode == "small":
    r = arr(n, 1, 8)
elif mode == "quiet":
    r = [BIG] * n
elif mode == "station":
    r = [BIG] * n
    r[0] = 7
elif mode == "halving":
    r = [BIG] * n
    s, j = BIG - 1, 0
    step = max(1, n // 100)
    while s > 0 and n - 1 - j * step >= 0:
        a = s // 2 + 1
        r[n - 1 - j * step] = a
        s -= a
        j += 1
elif mode == "primes":
    r = [rng.randint(500000000, BIG) if rng.random() < 0.999 else rng.randint(1, 1000) for _ in range(n)]
else:
    r = [rng.choice([rng.randint(1, BIG), rng.randint(1, 1000), rng.randint(BIG // 2, BIG)]) for _ in range(n)]
print(*r)
for _ in range(q):
    u = rng.randint(1, n)
    if kind == "path" and mode in ("quiet", "station", "halving", "primes"):
        u = rng.randint(n - n // 20, n)
    if mode == "small":
        w = rng.randint(1, 30)
    elif mode in ("quiet", "station"):
        w = rng.randint(BIG // 2, BIG - 1)
    elif mode in ("halving", "primes"):
        w = BIG - 1
    else:
        w = rng.choice([rng.randint(1, BIG), BIG])
    print(u, w)
