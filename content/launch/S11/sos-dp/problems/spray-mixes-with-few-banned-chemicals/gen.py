import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, m, k, kind = A[1], A[2], A[3], A[4], A[5]
full = (1 << m) - 1
if kind == "random":
    a, s = arr(n, 0, full), arr(q, 0, full)
elif kind == "same":
    x = rng.randrange(full + 1)
    a = [x] * n
    s = [x ^ rng.choice([0, 1 << rng.randrange(m), 1 << rng.randrange(m)]) for _ in range(q)]
elif kind == "full":
    a, s = [full] * n, [full if i % 3 == 0 else full & ~(1 << rng.randrange(m)) & ~(1 << rng.randrange(m)) for i in range(q)]
elif kind == "empty":
    a, s = arr(n, 0, full), [0] * q
elif kind == "few":
    a = [(1 << rng.randrange(m)) | (1 << rng.randrange(m)) for _ in range(n)]
    s = [rng.randrange(full + 1) & rng.randrange(full + 1) for _ in range(q)]
elif kind == "dense":
    a = [full & ~(1 << rng.randrange(m)) for _ in range(n)]
    s = [full & ~(1 << rng.randrange(m)) & ~(1 << rng.randrange(m)) for _ in range(q)]
print(n, q, m, k)
print(*a)
print(*s)
