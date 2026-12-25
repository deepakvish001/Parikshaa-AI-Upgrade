import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1
def bits(x):
    return bin(x).count("1")
if kind == "random":
    a = arr(n, 0, full)
elif kind == "same":
    a = [rng.randrange(full + 1)] * n
elif kind == "chain":
    a = [(1 << (i % (m + 1))) - 1 for i in range(n)]
    rng.shuffle(a)
elif kind == "gaps":
    pool = [x for x in range(full + 1) if bits(x) % 3 == 0]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "distinct":
    n = min(n, full + 1)
    a = rng.sample(range(full + 1), n)
elif kind == "antichain":
    pool = [x for x in range(full + 1) if bits(x) == m // 2]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "two":
    a = [rng.choice([1, full]) for _ in range(n)]
elif kind == "ends":
    a = [rng.choice([0, 1 << rng.randrange(m), full]) for _ in range(n)]
print(n, m)
print(*a)
