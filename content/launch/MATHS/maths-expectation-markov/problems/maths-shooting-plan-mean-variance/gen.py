import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
middle = list(range(2, n))
if kind not in ("sorted", "ladder_sorted"):
    rng.shuffle(middle)
name = [0, 1] + middle + [n]
pairs = set()
if kind in ("ladder", "ladder_sorted"):
    for i in range(1, n):
        start = i + 1 if i % 2 == 0 else i + 2
        if i == 1:
            start = 2
        for j in (start, start + 1):
            if j <= n:
                pairs.add((i, j))
        if start > n:
            pairs.add((i, n))
elif kind in ("path", "skip"):
    for i in range(1, n):
        pairs.add((i, i + 1))
        if kind == "skip" and i + 2 <= n:
            pairs.add((i, i + 2))
elif kind == "star":
    for i in range(2, n):
        pairs.add((1, i))
        pairs.add((i, n))
    if n == 2:
        pairs.add((1, 2))
else:
    for i in range(1, n):
        pairs.add((i, rng.randint(i + 1, min(n, i + 4))))
    for _ in range(2 * n):
        i = rng.randint(1, n - 1)
        j = rng.randint(i + 1, n)
        if len(pairs) < 50000:
            pairs.add((i, j))
pairs = list(pairs)
rng.shuffle(pairs)
print(n, len(pairs))
if kind == "equal":
    print(*([7] * n))
elif kind == "zero":
    print(*[rng.choice((0, 0, 1)) for _ in range(n)])
else:
    print(*arr(n, 0, 1000))
for i, j in pairs:
    w = 1 if kind == "equal" else rng.choice((1, 100)) if kind == "skew" else rng.randint(1, 100)
    print(name[i], name[j], w)
