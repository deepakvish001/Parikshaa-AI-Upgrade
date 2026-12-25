import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("big", "wide", "tiny"):
    n, q = 100000, 30000
else:
    n, q = A[2], A[3]
dial = [9] * n if kind in ("big", "nines") else [0] * n if kind == "zeros" else arr(n, 0, 9)
print(n, q)
print(*dial)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    t = rng.randint(1, 2)
    if kind in ("big", "wide"):
        l = rng.randint(1, 3)
        r = n - rng.randint(0, 2)
    if kind == "tiny":
        r = min(n, l + rng.randint(0, 3))
    if kind == "full":
        l, r = 1, n
    if i == q - 1:
        t = 2
    if t == 1:
        k = rng.choice([1, 9, 10, 11, 10**9, 999999999]) if kind in ("big", "tens") else rng.randint(1, 10**9) if kind != "nines" else 1
        print(1, l, r, k)
    else:
        print(2, l, r)
