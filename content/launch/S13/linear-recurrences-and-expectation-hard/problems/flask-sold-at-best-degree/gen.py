import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q, top, gas = A[1], A[2], A[3], A[4], A[5]
a = arr(n + 1, 0, top)
c = arr(n - 1, 0, gas)
if kind == "closed":
    a = [x if rng.random() < 0.3 else -1 for x in a]
elif kind == "deserted":
    a = [-1] * (n + 1)
elif kind == "free":
    c = [0] * (n - 1)
elif kind == "dear":
    c = [gas] * (n - 1)
elif kind == "bowl":
    # with this gas the shifted prices are almost on one line
    c = [gas] * (n - 1)
    a = [min(10**12, gas * i * i + rng.randint(0, top)) for i in range(n + 1)]
elif kind == "line":
    c = [gas] * (n - 1)
    a = [min(10**12, gas * i * i + top * i) for i in range(n + 1)]
elif kind == "dome":
    # cheap gas and prices on a hill: every degree is a selling point
    a = [top + i * (n - i) for i in range(n + 1)]
elif kind == "stairs":
    # slowly growing jumps: many points are removed at once
    a = [(i.bit_count() if hasattr(i, "bit_count") else bin(i).count("1")) * top // 20 for i in range(n + 1)]
a[0] = rng.randint(0, top)
a[n] = rng.randint(0, top)
if kind == "line":
    a[0], a[n] = 0, min(10**12, gas * n * n + top * n)
if kind == "bowl":
    a[n] = min(10**12, gas * n * n)
print(n, q)
print(*a)
print(*c)
print(*(rng.randint(0, n) for _ in range(q)))
