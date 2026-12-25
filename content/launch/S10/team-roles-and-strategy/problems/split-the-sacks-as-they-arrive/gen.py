import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "mix":
    a, b = arr(n, 1, 9), arr(n, 1, 9)
elif kind == "tiny":
    a, b = arr(n, 1, 3), arr(n, 1, 3)
elif kind == "ratio":
    k = [rng.randint(1, 4) for _ in range(n)]
    a = [2 * x for x in k]
    b = [3 * x for x in k]
elif kind == "equal":
    a = [rng.randint(1, 9)] * n
    b = [rng.randint(1, 9)] * n
elif kind == "lop":
    a = [rng.choice([1, 2, 30]) for _ in range(n)]
    b = [rng.choice([1, 2, 30]) for _ in range(n)]
elif kind == "big":
    a, b = arr(n, 1, 1000), arr(n, 1, 1000)
elif kind == "full":
    a, b = arr(n, 990, 1000), arr(n, 990, 1000)
elif kind == "max":
    a, b = [1000] * n, [1000] * n
elif kind in ("up", "down"):
    pairs = [(rng.randint(1, 1000), rng.randint(1, 1000)) for _ in range(n)]
    pairs.sort(key=lambda p: p[0] / p[1], reverse=kind == "down")
    a = [p[0] for p in pairs]
    b = [p[1] for p in pairs]
else:
    a, b = arr(n, 1, 20), arr(n, 900, 1000)
print(n)
print(*a)
print(*b)
