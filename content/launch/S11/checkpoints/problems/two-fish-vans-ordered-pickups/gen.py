import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
top = 10**6
sa, sb, p, q = rng.randint(0, top), rng.randint(0, top), rng.randint(1, 10**4), rng.randint(1, 10**4)
if kind == "small":
    m = rng.choice([3, 6, 12, 40])
    sa, sb, p, q = rng.randint(0, m), rng.randint(0, m), rng.randint(1, 6), rng.randint(1, 6)
    x = arr(n, 0, m)
elif kind == "equalrate":
    sa, sb = rng.randint(0, 20), rng.randint(0, 20)
    p = q = rng.randint(1, 5)
    x = arr(n, 0, 20)
elif kind == "lopsided":
    sa, sb = rng.randint(0, 30), rng.randint(0, 30)
    p, q = rng.choice([(1, 10000), (10000, 1), (100, 101)])
    x = arr(n, 0, 30)
elif kind == "two":
    u, v = 3, 17
    sa, sb, p, q = 0, 20, rng.randint(1, 4), rng.randint(1, 4)
    x = [rng.choice([u, u, v, v, 10]) for _ in range(n)]
elif kind == "random":
    x = arr(n, 0, top)
elif kind == "clusters":
    x = [rng.choice([0, 500000, 1000000]) + (0 if i % 3 else 0) for i in range(n)]
    x = [min(top, v + rng.randint(0, 5)) for v in x]
elif kind == "ping":
    p, q = 10000, 10000
    sa, sb = 0, 0
    x = [top if i % 2 else 0 for i in range(n)]
elif kind == "far":
    p, q = 10000, 10000
    sa, sb = 0, 0
    x = [[0, 500000, 1000000][i % 3] for i in range(n)]
elif kind == "walk":
    cur = 500000
    x = []
    for i in range(n):
        cur = max(0, min(top, cur + rng.randint(-50, 60)))
        x.append(cur if i % 50 else rng.randint(0, top))
else:
    sa, sb = 0, top
    p, q = 1, 10000
    x = [(i * 7919) % (top + 1) for i in range(n)]
print(n, sa, sb, p, q)
print(*x)
