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


n, c, kind = A[1], A[2], A[3]
if kind == "same":
    row = [rng.randint(1, 100)] * n
elif kind == "alt":
    row = [1 + i % 2 for i in range(n)]
elif kind == "distinct":
    row = perm(n)
elif kind == "comb":
    row = [1 if i % 2 == 0 else rng.randint(2, c + 1) for i in range(n)]
elif kind == "runs":
    row = []
    while len(row) < n:
        row += [rng.randint(1, c)] * rng.randint(1, 4)
    row = row[:n]
elif kind == "nest":
    half = [1 + i % c for i in range(n // 2)]
    row = half + half[::-1] + [1] * (n % 2)
else:
    row = arr(n, 1, c)
print(n)
print(*row)
