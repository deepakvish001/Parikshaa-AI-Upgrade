import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V = 10**9
T = 0
if kind == "tiny":
    a = arr(n, -2, 2)
    T = rng.randint(-3, 3)
elif kind == "binary":
    a = arr(n, 0, 1)
    T = rng.randint(0, 1)
elif kind == "zeros":
    a = [0] * n
    T = rng.choice([0, 0, 1])
elif kind == "same":
    v = rng.randint(1, 3)
    a = [v] * n
    T = rng.choice([v, 0])
elif kind == "alternate":
    v = rng.randint(1, 3)
    a = [v if i % 2 == 0 else -v for i in range(n)]
    T = rng.choice([v, -v, 2 * v, -3 * v])
elif kind == "planted":
    a = arr(n, -9, 9)
    l = rng.randint(0, n - 1)
    r = rng.randint(l, n - 1)
    for i in range(l, r + 1):
        T = a[i] - T
elif kind == "negative":
    a = arr(n, -5, -1)
    T = rng.randint(-6, 6)
elif kind == "random":
    a = arr(n, -V, V)
    T = a[rng.randrange(n)]
elif kind == "small_large":
    a = arr(n, -3, 3)
    T = rng.randint(-2, 2)
elif kind == "growing":
    a = [(V - rng.randint(0, 1)) * (1 if i % 2 else -1) for i in range(n)]
    l = rng.randint(0, n // 2)
    for i in range(l, n):
        T = a[i] - T
elif kind == "growing_exact":
    a = [V if i % 2 == 0 else -V for i in range(n)]
    T = V * (n // 2)
elif kind == "all_zero":
    a = [0] * n
elif kind == "all_hit":
    a = [V] * n
    T = V
elif kind == "bucket":
    qs = [0]
    for i in range(1, n + 1):
        qs.append((i % 4500) * 107897)
    a = [qs[i] + qs[i - 1] for i in range(1, n + 1)]
    T = 107897
elif kind == "bucket2":
    qs = [0]
    for i in range(1, n + 1):
        qs.append((i % 2700) * 172933)
    a = [qs[i] + qs[i - 1] for i in range(1, n + 1)]
    T = 172933
print(n, T)
print(*a)
