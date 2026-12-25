import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, top, kind = A[1], A[2], A[3], A[4]
full = (1 << m) - 1
zones = arr(n, 0, full)
if kind == "few":
    zones = [(1 << rng.randrange(m)) | (1 << rng.randrange(m)) for _ in range(n)]
elif kind == "full":
    zones = [full] * n
elif kind == "near":
    zones = [full ^ (1 << rng.randrange(m)) for _ in range(n)]
elif kind == "same":
    zones = [rng.randint(0, full)] * n
elif kind == "single":
    zones = [1 << rng.randrange(m) for _ in range(n)]
elif kind == "empty":
    zones = [0] * n
fare = [top] * n if kind in ("full", "single", "near") else arr(n, 1, top)
print(m, n)
for z, f in zip(zones, fare):
    print(z, f)
