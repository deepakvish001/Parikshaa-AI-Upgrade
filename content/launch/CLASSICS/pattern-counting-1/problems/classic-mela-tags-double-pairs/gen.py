import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "noise":
    a = arr(n, -4, 4)
elif kind in ("pairs", "broken", "odd"):
    lim = 3 if n <= 20 else 500000000
    a = []
    for _ in range(max(1, n // 2)):
        x = rng.randint(-lim, lim)
        a += [x, 2 * x]
    if kind == "broken":
        i = rng.randrange(len(a))
        a[i] += rng.choice([-1, 1]) if abs(a[i]) < 10**9 else (-1 if a[i] > 0 else 1)
    if kind == "odd":
        a.append(rng.choice(a))
    rng.shuffle(a)
elif kind == "chain":
    a = [1] * (n // 2) + [2] * (n // 2)
    rng.shuffle(a)
elif kind == "negchain":
    a = [-3] * (n // 2) + [-6] * (n // 2)
    rng.shuffle(a)
elif kind == "zeros":
    a = [0] * n
elif kind == "ladder":
    a = []
    while len(a) < n:
        x = rng.choice([-1, 1]) * rng.randint(1, 900)
        for k in range(10):
            a.append(x << (2 * k))
            a.append(x << (2 * k + 1))
    a = a[:n]
    rng.shuffle(a)
elif kind == "huge":
    a = []
    for _ in range(n // 2):
        x = rng.choice([-1, 1]) * rng.randint(400000000, 500000000)
        a += [x, 2 * x]
    rng.shuffle(a)
else:
    a = [1] * (n // 2 + 1) + [2] * (n // 2 - 1)
print(len(a))
print(*a)
