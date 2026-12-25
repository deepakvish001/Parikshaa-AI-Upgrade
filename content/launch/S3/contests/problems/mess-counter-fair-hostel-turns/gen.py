import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
top = 10**9
hs = min(n, 4)
if kind == "tiny":
    a = sorted(arr(n, 0, 3)); h = arr(n, 1, min(n, 3))
elif kind == "gaps":
    a = sorted(arr(n, 0, 3 * n)); h = arr(n, 1, hs)
elif kind == "burst":
    base = sorted(arr(min(n, 3), 0, 2 * n)); a = sorted(rng.choice(base) for _ in range(n)); h = arr(n, 1, hs)
elif kind == "zero":
    a = [0] * n; h = arr(n, 1, hs)
elif kind == "onehostel":
    a = sorted(arr(n, 0, n)); h = [rng.randint(1, n)] * n
elif kind == "distinct":
    a = [0] * n; h = perm(n)
elif kind == "revids":
    a = sorted(arr(n, 0, 2)); h = sorted(arr(n, 1, n), reverse=True)
elif kind == "comeback":
    a = []; h = []
    t = 0
    for i in range(n):
        t += rng.choice([0, 0, 1, 1, 1, 4])
        a.append(t)
        h.append(1 if rng.random() < 0.5 else rng.randint(1, hs))
elif kind == "latecomer":
    half = n // 2
    a = [0] * half + sorted(arr(n - half, half, n)); h = [1] * half + [rng.randint(2, max(2, hs)) for _ in range(n - half)]
    h = [min(x, n) for x in h]
elif kind == "far":
    a = sorted(arr(n, 0, top)); h = arr(n, 1, n)
elif kind == "late":
    a = [top] * n; h = perm(n)
elif kind == "many":
    a = sorted(arr(n, 0, n // 2)); h = arr(n, 1, n)
else:
    half = n // 2
    a = [0] * half + [rng.choice([1, 2]) for _ in range(n - half)]; a.sort(); h = perm(half) + arr(n - half, 1, half or 1)
print(n)
for x, y in zip(a, h):
    print(x, y)
