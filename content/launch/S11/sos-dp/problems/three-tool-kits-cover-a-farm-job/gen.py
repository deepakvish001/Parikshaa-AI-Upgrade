import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, m, kind = A[1], A[2], A[3], A[4]
full = (1 << m) - 1
r = arr(q, 0, full)
if kind == "random":
    a = arr(n, 0, full)
elif kind == "same":
    x = rng.randrange(full + 1)
    a = [x] * n
    r = [x if i % 2 else x | (1 << rng.randrange(m)) for i in range(q)]
elif kind == "full":
    a = [full] * n
elif kind == "single":
    a = [1 << (i % m) for i in range(n)]
    r = [(1 << rng.randrange(m)) | (1 << rng.randrange(m)) | (1 << rng.randrange(m)) for _ in range(q)]
    r[0] = full
elif kind == "notop":
    a = arr(n, 0, max(0, (full >> 2)))
elif kind == "dense":
    a = [full & ~(1 << rng.randrange(m)) for _ in range(n)]
    r = [full if i % 2 else full & ~(1 << rng.randrange(m)) for i in range(q)]
elif kind == "sparse":
    a = [(1 << rng.randrange(m)) | (1 << rng.randrange(m)) for _ in range(n)]
    r = [rng.randrange(full + 1) & rng.randrange(full + 1) for _ in range(q)]
print(n, q, m)
print(*a)
print(*r)
