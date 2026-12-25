import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
n = max(n, 2)
big = 10**9
c = rng.choice((0, 1, 2, 3))
hi = 12
if kind in ("large", "wide", "huge"):
    hi = big
    c = rng.randint(0, 10**6)
if kind == "steep":
    c = 10**6
    hi = 1000
if kind == "free":
    c = 0
if kind == "huge":
    c = 0
s = arr(n, 0, hi)
w = arr(n, 0, hi)
if kind == "huge":
    s = arr(n, big - 100, big)
    w = arr(n, big - 100, big)
if kind == "self":
    for k in range(0, n, 3):
        s[k] = w[k] = 1000
if kind == "back":
    s = sorted(s)
    w = sorted(w, reverse=True)
print(n, q, c)
print(*s)
print(*w)
for k in range(q):
    if k < q - 1 and rng.random() < 0.3:
        print(1, rng.randint(1, n), rng.randint(hi - min(hi, 100), hi), rng.randint(0, hi))
    else:
        l = rng.randint(1, n - 1)
        r = rng.randint(l + 1, n)
        if n > 100 and kind != "mix":
            l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        print(2, l, r, 0)
