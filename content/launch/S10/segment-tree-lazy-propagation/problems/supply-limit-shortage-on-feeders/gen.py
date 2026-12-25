import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = 8 if n <= 20 else 10**8
demand = arr(n, 0, big)
if kind == "equal":
    demand = [big] * n
if kind == "max":
    demand = [10**8] * n
if kind == "sorted":
    demand.sort()
if kind == "desc":
    demand.sort(reverse=True)
print(n, q)
print(*demand)
for i in range(q):
    t = 1 if rng.random() < 0.5 else 2
    if i == q - 1:
        t = 2
    l, r = rng.randint(1, n), rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    wide = kind in ("wide", "max") or (kind in ("mixed", "sorted", "desc") and rng.random() < 0.4)
    if wide:
        l, r = rng.randint(1, 1 + n // 30), rng.randint(n - n // 30, n)
    if kind == "mixed" and not wide and rng.random() < 0.5:
        r = min(n, l + rng.randint(0, 3))
    v = rng.randint(0, big)
    if kind == "max":
        v = rng.randint(0, 5)
    if kind == "low":
        v = rng.randint(0, big // 4)
    if t == 1:
        print(1, l, r, v)
    else:
        print(2, l, r)
