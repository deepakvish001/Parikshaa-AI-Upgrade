import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


k, n, kind = A[1], A[2], A[3]
full = (1 << k) - 1
if kind == "full":
    vats = [full] * n
elif kind == "single":
    vats = [1 << (i % k) for i in range(n)]
elif kind == "once":
    vats = [1 << i for i in range(k)][:n]
    n = len(vats)
elif kind == "dense":
    vats = [rng.randint(1, full) | rng.randint(1, full) for _ in range(n)]
elif kind == "pairs":
    base = [(1 << i) | (1 << ((i + 1) % k)) for i in range(k)]
    vats = [base[i % k] or 1 for i in range(n)]
elif kind == "twin":
    pool = arr(max(1, n // 2), 1, full)
    vats = (pool + pool)[:n]
    n = len(vats)
else:
    vats = [(1 << rng.randrange(k)) | (1 << rng.randrange(k)) for _ in range(n)]
print(k, n)
print(*vats)
