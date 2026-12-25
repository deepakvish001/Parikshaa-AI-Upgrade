import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, V, kind = A[1], A[2], A[3]
k = rng.randint(1, n - 1)
if kind.startswith("big"):
    k = n - 1 - rng.randint(0, min(2, n - 2))
    kind = kind[3:] or "rand"
elif kind.startswith("short"):
    k = rng.randint(1, min(3, n - 1))
    kind = kind[5:] or "rand"
h = arr(n, 0, V)
f = arr(n, 0, V)
if kind == "cheap":
    f = arr(n, 0, V // 20)
elif kind == "dear":
    f = arr(n, V // 2, V)
elif kind == "flat":
    h = [rng.randint(0, V)] * n
elif kind == "slope":
    h = sorted(h)
    f = arr(n, 0, V // 50)
elif kind == "zigzag":
    h = [(V if i % 2 else 0) for i in range(n)]
    f = arr(n, V // 2, V)
elif kind == "peaks":
    h = [rng.choice([0, V]) if rng.random() < 0.05 else V // 2 for i in range(n)]
    f = arr(n, V // 4, V // 2)
elif kind == "maxfee":
    h = arr(n, 0, V // 100)
    f = [V] * n
print(n, k)
print(*h)
print(*f)
