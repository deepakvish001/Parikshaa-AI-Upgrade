import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
full = (1 << 29) - 1
f, b = [], []
if kind == "tiny":
    f, b = arr(n, 0, 3), arr(n, 0, 3)
elif kind == "small":
    f, b = arr(n, 0, 15), arr(n, 0, 15)
elif kind == "rich":
    for _ in range(n):
        x = 15 ^ (1 << rng.randint(0, 3))
        y = 15 ^ (1 << rng.randint(0, 3))
        f.append(x)
        b.append(y)
elif kind == "split":
    for _ in range(n):
        x, y = 8 + rng.randint(0, 3), 4 + rng.randint(0, 3)
        if rng.randint(0, 1):
            x, y = y, x
        f.append(x)
        b.append(y)
elif kind == "same":
    f = arr(n, 0, 31)
    b = list(f)
elif kind == "zero":
    f, b = [0] * n, arr(n, 0, 7)
elif kind == "backonly":
    b = [rng.randint(0, 15) | 16 for _ in range(n)]
    f = arr(n, 0, 15)
elif kind == "planted":
    want = rng.randint(1, full)
    for _ in range(n):
        x = want | (rng.randint(0, full) & rng.randint(0, full))
        y = rng.randint(0, full) & rng.randint(0, full)
        if rng.randint(0, 1):
            x, y = y, x
        f.append(x)
        b.append(y)
elif kind == "lastfails":
    f, b = [full] * n, [full - 1] * n
    f[-1], b[-1] = 1 << 28, (1 << 28) - 1
elif kind == "lastturn":
    f, b = [full] * n, [0] * n
    f[-1], b[-1] = 0, full
elif kind == "allturn":
    f, b = [0] * n, [full] * n
else:
    f, b = arr(n, 0, top), arr(n, 0, top)
print(n)
print(*f)
print(*b)
