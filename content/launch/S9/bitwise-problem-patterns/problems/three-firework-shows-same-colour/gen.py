import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
top = 10**9
if kind == "tiny":
    a = arr(n, 0, 1)
elif kind == "two":
    a = arr(n, 0, 3)
elif kind == "zero":
    a = [0] * n
elif kind == "same":
    a = [rng.randint(1, top)] * n
elif kind == "pairs":
    a = []
    while len(a) < n:
        v = rng.randint(1, 3)
        a += [v, v]
    a = a[:n]
elif kind == "planted":
    c = rng.randint(1, top)
    a = []
    for part in range(3):
        size = n // 3 + (1 if part < n % 3 else 0)
        block = arr(size - 1, 0, 1)
        block = [c * x for x in block]
        last = c
        for v in block:
            last ^= v
        a += block + [last]
elif kind == "cancel":
    a = arr(n - 1, 0, 3)
    t = 0
    for v in a:
        t ^= v
    a.append(t)
elif kind == "dense":
    c = rng.randint(1, top)
    a = [c] * n
    if n % 2 == 0:
        a[-1] = 0
else:
    a = arr(n, 0, top)
print(n, k)
print(*a)
