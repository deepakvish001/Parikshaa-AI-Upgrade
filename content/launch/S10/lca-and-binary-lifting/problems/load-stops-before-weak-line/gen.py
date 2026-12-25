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
    if mode == "small":
        print(*arr(n - 1, 1, 4))
    elif mode == "strong":
        r = [100000] * (n - 1)
        for _ in range(rng.randint(1, 3)):
            r[rng.randrange(n - 1)] = 50000
        print(*r)
    elif mode == "flat":
        print(*[100000] * (n - 1))
    else:
        print(*arr(n - 1, 1, 100000))
for _ in range(q):
    u, v = rng.randint(1, n), rng.randint(1, n)
    if kind == "path" and mode in ("strong", "flat"):
        u, v = rng.randint(n - n // 10, n), rng.randint(1, max(1, n // 10))
        if rng.random() < 0.5:
            u, v = v, u
    if mode == "small":
        w = rng.randint(1, 5)
    elif mode == "strong":
        w = rng.choice([50000, 50001, 100000])
    elif mode == "flat":
        w = 100000 if rng.random() < 0.95 else 1
    else:
        w = rng.choice([rng.randint(1, 100000), rng.randint(1, 100), rng.randint(1, 5)])
    print(u, v, w)
