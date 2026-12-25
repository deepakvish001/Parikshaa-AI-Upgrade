import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1
if kind == "random":
    a = arr(n, 0, full)
elif kind == "dense":
    a = [full & ~(1 << rng.randrange(m)) & ~(1 << rng.randrange(m)) for _ in range(n)]
elif kind == "onehole":
    a = [full ^ (1 << (i % m)) for i in range(n)]
elif kind == "full":
    a = [full] * n
elif kind == "few":
    pool = arr(3, 0, full)
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "nofull":
    a = [rng.randrange(full + 1) & ~(1 << rng.randrange(m)) for _ in range(n)]
elif kind == "distinct":
    a = rng.sample(range(full + 1), min(n, full + 1))
    n = len(a)
elif kind == "large":
    a = [full] * n
    for i in range(n):
        for _ in range(3):
            a[i] &= ~(1 << rng.randrange(m))
else:
    a = [full ^ (1 << rng.randrange(m)) if i % 2 else rng.randrange(8) for i in range(n)]
print(n, m)
print(*a)
