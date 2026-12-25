import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, top, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    a = arr(n, 1, top)
elif kind == "small":
    a = arr(n, 1, min(top, k))
elif kind == "equal":
    v = rng.randint(1, top)
    a = [v] * n
elif kind == "zero":
    half = arr(n // 2, 1, top)
    a = half + half
    if len(a) < n:
        a.append(k + 1 if k < top else 1)
elif kind == "multiple":
    a = [max(1, min(top, (k + 1) * rng.randint(1, 3) + rng.randint(-1, 1))) for _ in range(n)]
elif kind == "big":
    a = arr(n, top - 1000, top)
print(len(a), k)
print(*a)
