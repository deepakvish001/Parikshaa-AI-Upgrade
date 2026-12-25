import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "none":
    base = rng.randrange(2**19)
    a = [base ^ rng.randrange(16) for _ in range(n)]
    k = 16
elif kind == "all":
    a = arr(n, 0, 2**20 - 1)
    k = 0
elif kind == "ends":
    a = [5] * n
    a[0] = 5 ^ (2**19)
    k = 2**19
elif kind == "middle":
    a = arr(n, 0, 3)
    for _ in range(rng.randint(1, 3)):
        a[rng.randrange(n)] = 2**18 + rng.randrange(4)
    k = 2**18
elif kind == "exact":
    x = rng.randrange(2**20)
    k = rng.randint(1, 2**19)
    a = [rng.choice([x, x, x, x ^ k, x ^ (k - 1)]) for _ in range(n)]
elif kind == "rare":
    a = arr(n, 0, 2**20 - 1)
    k = 2**20 - rng.randint(1, 3)
elif kind == "max":
    a = [rng.choice([0, 2**20 - 1]) for _ in range(n)]
    k = 2**20 - 1
else:
    top = 7 if kind == "tiny" else 2**20 - 1
    a = arr(n, 0, top)
    k = rng.randint(0, top + 1)
print(n, k)
print(*a)
