import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


k, n, kind = A[1], A[2], A[3]
full = (1 << k) - 1
if kind == "random":
    vats = arr(n, 0, full)
elif kind == "pairs":
    a = rng.randint(0, full)
    vats = [rng.choice([a, full ^ a, a, rng.randint(0, full)]) for _ in range(n)]
elif kind == "full":
    vats = [full] * n
elif kind == "extreme":
    vats = [rng.choice([0, full]) for _ in range(n)]
elif kind == "nolast":
    vats = [rng.randint(0, full >> 1) for _ in range(n)]
elif kind == "allbit":
    vats = [rng.randint(0, full) | 1 for _ in range(n)]
elif kind == "cover":
    vats = [i % (full + 1) for i in range(n)]
else:
    vats = [(1 << rng.randrange(k)) for _ in range(n)]
print(k, n)
print(*vats)
