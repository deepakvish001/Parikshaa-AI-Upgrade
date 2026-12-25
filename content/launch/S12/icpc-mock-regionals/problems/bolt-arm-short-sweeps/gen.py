import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, L, kind = A[1], A[2], A[3]
if kind == "small":
    a = arr(n, 0, 3)
elif kind == "flat":
    a = [rng.randint(1, 3)] * n
elif kind == "zigzag":
    a = [rng.randint(2, 4) if i % 2 == 0 else rng.randint(0, 2) for i in range(n)]
elif kind == "stairs":
    a = sorted(arr(n, 0, 4), reverse=rng.random() < 0.5)
elif kind == "ramp":
    a = [i * 1000 for i in range(n)]
elif kind == "big":
    a = [10**9 if i % 2 == 0 else 0 for i in range(n)]
elif kind == "bigflat":
    a = [10**9] * n
elif kind == "hill":
    a = [min(i, n - 1 - i) * 1000 for i in range(n)]
elif kind == "drop":
    a = []
    v = 10**9
    for i in range(n):
        v = max(0, v - rng.randint(0, 20000))
        a.append(v if i % 2 == 0 else max(0, v - 5000))
else:
    a = arr(n, 0, 10**9)
print(n, L)
print(*a)
