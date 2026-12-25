import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, size = A[1], A[2]
n = size if kind in ("open", "peaks", "one", "mix", "few") else rng.randint(1, size)
if kind == "open":
    s = [-1] * n
elif kind == "one":
    s = [1] * (n - 1) + [0]
elif kind == "peaks":
    s = [2] * (n // 2) + [rng.choice([0, -1]) for _ in range(n - n // 2)]
elif kind == "few":
    s = [-1] * n
    for _ in range(rng.randint(1, 4)):
        s[rng.randrange(n)] = rng.randint(0, 2)
elif kind == "real":
    row = perm(n)
    s = [0] * n
    for i, h in enumerate(row):
        s[h - 1] = sum(1 for j in (i - 1, i + 1) if 0 <= j < n and row[j] > h)
    s = [x if rng.random() < 0.6 else -1 for x in s]
elif kind == "random":
    s = [rng.randint(-1, 2) for _ in range(n)]
else:
    s = [rng.choice([-1, -1, -1, 1, 1]) for _ in range(n)]
    for i in range(n // 10):
        s[i] = rng.choice([2, -1])
    s[-1] = 0
print(n)
print(*s)
