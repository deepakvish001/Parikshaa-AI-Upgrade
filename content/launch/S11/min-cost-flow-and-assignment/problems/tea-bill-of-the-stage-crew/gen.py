import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
if kind == "tight":
    n = rng.randint(2, n)
c = arr(m, 1, 100)
if kind == "equal":
    c = [c[0]] * m
if kind == "cheaptea":
    c = [1] * m
rows = []
for i in range(n):
    if kind == "zero":
        rows.append([0] * m)
    elif kind == "small":
        rows.append(arr(m, 0, 5))
    else:
        rows.append(arr(m, 0, 1000 if kind != "equal" else 3))
    if kind in ("sparse", "tight"):
        keep = rng.randrange(m)
        rows[-1] = [x if j == keep or rng.random() < 0.3 else -1 for j, x in enumerate(rows[-1])]
    if kind == "trap":
        rows[-1] = [rng.randint(0, 3) if j == 0 else rng.randint(20, 40) for j in range(m)]
if kind == "trap":
    c = [rng.randint(1, 3) for _ in range(m)]
if kind == "blocked":
    rows[rng.randrange(n)] = [-1] * m
if kind == "big":
    c = [100] * m
    rows = [[1000] * m for _ in range(n)]
print(n, m)
print(*c)
for row in rows:
    print(*row)
