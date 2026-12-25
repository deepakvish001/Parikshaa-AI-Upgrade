import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = 10**9
hi = big
if kind in ("small", "ties", "few"):
    hi = 5
a = arr(n, 0, hi)
if kind == "full":
    a = [big] * n
if kind == "quiet":
    a = arr(n, 0, 1000)
print(n, q)
print(*a)
for t in range(q):
    changes = {"refill": 0.5, "quiet": 0.0, "full": 0.0, "far": 0.1}.get(kind, 0.3)
    if t < q - 1 and rng.random() < changes:
        i = n if kind == "far" else rng.randint(1, n)
        print(1, i, rng.randint(hi - min(hi, 5), hi))
        continue
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    x = rng.randint(0, hi)
    k = rng.randint(1, n)
    if kind == "few":
        k = rng.randint(1, 2)
    if kind == "ties":
        x = rng.choice(a)
    if kind in ("quiet", "far", "full", "refill"):
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        l, r = min(l, max(r, 1)), max(r, 1)
    if kind == "quiet":
        x = rng.randint(1000, big)
    if kind in ("far", "full"):
        x = rng.choice((0, big - 6))
        k = n if t % 2 == 0 else 1
    if kind == "refill":
        x = 0
        k = rng.randint(1, 3)
    print(2, l, r, x, k)
