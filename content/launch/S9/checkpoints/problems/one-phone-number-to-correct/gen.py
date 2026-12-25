import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
f = [0] * (n + 1)


def other(i, lo=1, hi=None):
    while True:
        x = rng.randint(lo, hi or n)
        if x != i:
            return x


if kind == "random":
    for i in range(1, n + 1):
        f[i] = other(i)
elif kind == "pairs":
    for i in range(1, n + 1):
        f[i] = i + 1 if i % 2 and i < n else i - 1
elif kind == "star":
    for i in range(1, n + 1):
        f[i] = 1 if i > 1 else 2
elif kind == "ring":
    for i in range(1, n + 1):
        f[i] = i % n + 1
elif kind == "tail":
    f[1], f[2] = 2, 1
    for i in range(3, n + 1):
        f[i] = i - 1
elif kind == "far":
    half = n // 2
    for i in range(1, half):
        f[i] = i + 1
    f[half] = 1
    for i in range(half + 1, n):
        f[i] = i + 1
    f[n] = half + 1
elif kind == "trees":
    cut = max(2, n // 4)
    f[1], f[2] = 2, 1
    for i in range(3, n + 1):
        f[i] = other(i, 1, i - 1) if i <= cut or i > cut + 2 else (cut + 2 if i == cut + 1 else cut + 1)
    if cut + 2 > n:
        f[n] = 1
else:
    label = list(range(2, n + 1))
    rng.shuffle(label)
    order = [1] + label
    for k in range(1, n):
        f[order[k]] = order[k - 1]
    f[1] = order[min(n - 1, 2)]
print(n)
print(*f[1:])
