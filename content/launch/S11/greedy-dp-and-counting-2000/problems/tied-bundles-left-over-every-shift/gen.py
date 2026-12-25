import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]


def split(level, depth, out):
    if depth == 0 or level == 1:
        out.append(level)
        return
    split(level - 1, depth - 1, out)
    split(level - 1, depth - 1, out)


if kind == "random":
    a = arr(n, 1, 3)
elif kind == "wide":
    a = arr(n, 1, 30)
elif kind == "equal":
    a = [1] * n
elif kind == "top":
    a = [30] * n
elif kind == "alternate":
    a = [1 + i % 2 for i in range(n)]
elif kind == "up":
    a = [1 + i * 30 // n for i in range(n)]
elif kind == "down":
    a = [30 - i * 30 // n for i in range(n)]
elif kind == "stairs":
    a = []
    while len(a) < n:
        k = rng.randint(2, 14)
        a += list(range(k, 0, -1)) + [1]
    a = a[:n]
elif kind == "trees":
    a = []
    while len(a) < n:
        split(rng.randint(3, 18), rng.randint(1, 16), a)
    a = a[:n]
elif kind == "perfect":
    a = []
    while len(a) < n:
        split(18, 17, a)
    a = a[:n]
elif kind == "broken":
    a = [1] * n
    for i in range(rng.randint(1, max(1, n // 50)), n, max(2, n // 40)):
        a[i] = rng.randint(2, 20)
elif kind == "tower":
    a = [1] + list(range(1, 31))
    a = (a + [30] * n)[:n]
elif kind == "low":
    a = [rng.choice([1, 1, 1, 2, 2, 3]) for _ in range(n)]
elif kind == "mirror":
    half = arr((n + 1) // 2, 1, 4)
    a = (half + half[::-1])[:n]
print(n)
print(*a)
