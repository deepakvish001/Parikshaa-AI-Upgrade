import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
top = 30
if kind in ("big", "allneed"):
    top = 1000
if kind == "tiny":
    top = 2
a = arr(n, 0, min(m, 3))
b = arr(m, 0, min(n, 3))
if kind in ("big", "half", "clash"):
    a = arr(n, 0, m)
    b = arr(m, 0, n)
if kind == "allneed":
    a, b = [m] * n, [n] * m
if kind == "half":
    a, b = [(m + 1) // 2] * n, [(n + 1) // 2] * m
if kind == "rowsonly":
    b = [0] * m
    a = arr(n, 0, m)
if kind == "colsheavy":
    a = [1] * n
    b = arr(m, n // 2, n)
if kind == "none":
    a, b = [0] * n, [0] * m
if kind == "impossible":
    if rng.random() < 0.5:
        a[rng.randrange(n)] = rng.randint(m + 1, 15) if m < 15 else 15
    else:
        b[rng.randrange(m)] = min(15, n + 1)
w = [arr(m, 0, top) for i in range(n)]
if kind == "clash":
    w = [[rng.randint(0, 2) if j == 0 or i == 0 else rng.randint(10, 30) for j in range(m)] for i in range(n)]
print(n, m)
print(*a)
print(*b)
for row in w:
    print(*row)
