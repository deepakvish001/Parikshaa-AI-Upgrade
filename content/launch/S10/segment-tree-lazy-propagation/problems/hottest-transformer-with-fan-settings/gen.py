import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
small = n <= 20
base = 6 if small else 10**8
rate = [rng.randint(-5, 5) if small else rng.randint(-1000, 1000) for _ in range(3)]
temp = arr(n, -base, base)
fan = arr(n, 0, 2)
hours = 4 if small else 10**4
if kind == "hot":
    rate = [1000, 999, 998]
    temp = [10**9] * n
    hours = 10**4
if kind == "cross":
    rate = [-rng.randint(1, 4), 0, rng.randint(1, 4)]
if kind == "same":
    temp = [base] * n
if kind == "cold":
    rate = [-1000, -999, -998]
    temp = [-10**9] * n
    hours = 10**4
print(n, q)
print(*rate)
print(*temp)
print(*fan)
for i in range(q):
    t = rng.choice((1, 1, 2, 3, 3))
    if i == q - 1:
        t = 3
    if kind in ("hot", "cold"):
        t = 3 if i % 50 == 49 or i == q - 1 else (2 if rng.random() < 0.05 else 1)
    l, r = rng.randint(1, n), rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    wide = kind in ("wide", "hot", "cold") or (kind in ("mixed", "cross") and rng.random() < 0.4)
    if wide:
        l, r = rng.randint(1, 1 + n // 30), rng.randint(n - n // 30, n)
    if kind == "mixed" and not wide and rng.random() < 0.5:
        r = min(n, l + rng.randint(0, 3))
    if t == 1:
        print(1, l, r, rng.randint(1, hours))
    elif t == 2:
        print(2, l, r, rng.randint(0, 2))
    else:
        print(3, l, r)
