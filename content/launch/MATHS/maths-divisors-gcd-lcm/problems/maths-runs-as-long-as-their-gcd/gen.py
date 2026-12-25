import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, v = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, v)
elif kind == "multi":
    g = rng.randint(1, max(1, v))
    a = [g * rng.randint(1, 3) for _ in range(n)]
elif kind == "equal":
    a = [v] * n
elif kind == "blocks":
    a = []
    while len(a) < n:
        g = rng.randint(1, v)
        a += [g * rng.randint(1, 3) for _ in range(rng.randint(1, 2 * v))]
    a = a[:n]
elif kind == "powers":
    a = []
    x = 1 << 29
    while len(a) < n:
        a.append(x)
        x = x // 2 if x > 1 else 1 << 29
elif kind == "big":
    a = [rng.choice([720720, 1441440, 2162160]) * rng.randint(1, 400) for _ in range(n)]
print(n)
print(*a)
