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


n, k, kind = A[1], A[2], A[3]
if kind == "rand":
    crop = arr(n, 1, max(1, n // 3))
elif kind == "few":
    crop = arr(n, 1, min(n, 3))
elif kind == "many":
    crop = arr(n, 1, min(n, 50))
elif kind == "same":
    crop = [1] * n
elif kind == "distinct":
    crop = perm(n)
elif kind == "mirror":
    half = perm((n + 1) // 2)
    crop = (half + half[::-1])[:n]
elif kind == "cycle":
    m = max(1, n // (k + 1))
    crop = [i % m + 1 for i in range(n)]
elif kind == "blocks":
    crop = []
    while len(crop) < n:
        crop += [rng.randint(1, min(n, 8))] * rng.randint(1, max(1, n // 10))
    crop = crop[:n]
elif kind == "nested":
    crop = [min(i, n - 1 - i) % max(1, n // 4) + 1 for i in range(n)]
print(n, k)
print(*crop)
