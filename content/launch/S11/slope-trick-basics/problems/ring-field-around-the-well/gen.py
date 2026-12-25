import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
small = n <= 10
V = 9 if small else 10**6
S = 4 if small else 2000
a = arr(n, 0, V)
g = arr(n, 0, S)
if kind == "equal":
    a = [rng.randint(0, V)] * n
elif kind == "two":
    a = [rng.choice([0, V]) for _ in range(n)]
elif kind == "zero":
    g = [0] * n
elif kind == "loose":
    g = [V] * n
elif kind == "closing":
    g = [V] * n
    g[n - 1] = 0
    a.sort()
elif kind == "ramp":
    a = [i * V // (n - 1) for i in range(n)]
    g = [V // n + 1] * n
    g[n - 1] = rng.randint(0, 1)
elif kind == "cliff":
    a = [0 if i < n // 2 else V for i in range(n)]
    g = [1] * n
elif kind == "zigzag":
    a = [V if i % 2 else 0 for i in range(n)]
    g = [rng.randint(0, 2) for _ in range(n)]
elif kind == "first_odd":
    a = [V] * n
    a[0] = 0
    g = [1] * n
elif kind == "tight":
    g = [rng.randint(0, 1) for _ in range(n)]
elif kind == "far":
    a = [V] * n
    for i in range(0, n, 3):
        a[i] = 0
    g = [0] * n
elif kind == "open_link":
    g = [1] * n
    g[rng.randrange(n)] = V
print(n)
print(*a)
print(*g)
