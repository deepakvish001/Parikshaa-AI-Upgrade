import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, V, kind = A[1], A[2], A[3]
l = rng.randint(1, max(1, n // 4))
m = rng.randint(l, max(l, n // 2))
r = rng.randint(m, max(m, (3 * n) // 4))
g = rng.randint(1, max(1, n // 8))
h = rng.randint(g, max(g, n // 3))
if kind.startswith("big"):
    l = rng.randint(1, 3)
    m = max(l, n // 2 - rng.randint(0, 2))
    r = max(m, n - rng.randint(0, 2))
    g = rng.randint(1, 3)
    h = rng.randint(g, max(g, n // 50))
    kind = kind[3:] or "rand"
elif kind.startswith("tiny"):
    l = rng.randint(1, min(2, n))
    m = min(n, l + rng.randint(0, 1))
    r = min(n, m + rng.randint(1, 3))
    g = 1
    h = min(n, rng.randint(2, 4))
    kind = kind[4:] or "rand"
elif kind.startswith("fixed"):
    l = m = r = rng.randint(1, max(1, n // 5))
    kind = kind[5:] or "rand"
g = min(g, n)
h = min(max(h, g), n)
a = arr(n, -V, V)
if kind == "up":
    a = arr(n, 1, V)
elif kind == "down":
    a = arr(n, -V, 0)
elif kind == "mostly":
    a = [rng.randint(0, V) if rng.random() < 0.85 else -V for _ in range(n)]
elif kind == "rare":
    a = [V if rng.random() < 0.1 else -rng.randint(0, V // 10) for _ in range(n)]
elif kind == "waves":
    w = rng.randint(1, max(1, m))
    a = [(1 if (i // w) % 2 == 0 else -1) * rng.randint(V // 2, V) for i in range(n)]
elif kind == "max":
    a = [V] * n
print(n, l, m, r, g, h)
print(*a)
