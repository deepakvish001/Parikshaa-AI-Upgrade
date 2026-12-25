import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
top = 30
rent = 60
if kind in ("big", "bigfull", "bigcheap"):
    top, rent = 10000, 10000
cap = arr(m, 1, 6 if n > 8 else 3)
if kind in ("bigfull", "bigcheap"):
    cap = [6] * m
if kind == "tight":
    while sum(cap) < n:
        cap[rng.randrange(m)] = min(6, cap[rng.randrange(m)] + 1)
if kind == "short":
    cap = [1] * m
    n = m + 1
f = arr(m, 0, rent)
if kind == "free":
    f = [0] * m
if kind == "dear":
    f = arr(m, 200, 300)
if kind == "bigcheap":
    f = arr(m, 0, 10)
d = [arr(m, 0, top) for i in range(n)]
if kind == "clash":
    d = [[rng.randint(0, 3) if j == 0 else rng.randint(20, 30) for j in range(m)] for i in range(n)]
print(n, m)
print(*f)
print(*cap)
for row in d:
    print(*row)
