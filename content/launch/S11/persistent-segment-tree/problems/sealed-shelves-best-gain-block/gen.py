import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
print(n, q)
if kind == "loss":
    g = arr(n, -top, -1)
elif kind == "gain":
    g = [top] * n
elif kind == "bridge":
    g = [rng.randint(1, top) if i % 2 == 0 else -rng.randint(1, max(1, top // 2)) for i in range(n)]
else:
    g = arr(n, -top, top)
print(*g)
if kind in ("gain", "wide"):
    y = [1] * n
    for i in rng.sample(range(n), min(n, 2)):
        y[i] = 5
elif kind == "rise":
    y = list(range(1, n + 1))
else:
    y = arr(n, 1, 20 if n < 200 else 10**9)
print(*y)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    Y = rng.choice(y) + rng.choice([0, 0, 0, 1, -1, 5])
    if kind in ("wide", "gain", "bridge", "loss") and rng.random() < 0.8:
        l, r = rng.randint(1, min(n, 3)), n - rng.randint(0, min(2, max(0, n - 3)))
        Y = max(y) - (rng.random() < 0.3)
    print(l, r, min(10**9, max(1, Y)))
