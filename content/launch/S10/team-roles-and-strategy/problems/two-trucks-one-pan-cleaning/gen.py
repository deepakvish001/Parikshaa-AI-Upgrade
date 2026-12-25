import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = A[3]
if kind == "mix":
    s = rng.randint(0, 4)
    da, db = arr(n, 1, 6), arr(m, 1, 6)
    top = sum(da) + sum(db) + s * 4
    ca, cb = sorted(arr(n, 3, top)), sorted(arr(m, 3, top))
elif kind == "any":
    s = rng.randint(0, 5)
    da, db = arr(n, 1, 6), arr(m, 1, 6)
    top = sum(da) + sum(db) + s * (n + m)
    ca, cb = arr(n, max(1, top // 3), top), arr(m, max(1, top // 3), top)
elif kind in ("tight", "zero", "slack"):
    s = 0 if kind == "zero" else rng.randint(1, 6)
    da, db = arr(n, 1, 6), arr(m, 1, 6)
    ca, cb = [0] * n, [0] * m
    i = j = clock = 0
    last = -1
    while i < n or j < m:
        side = 0 if j == m or (i < n and rng.random() < 0.5) else 1
        clock += s if last >= 0 and last != side else 0
        room = rng.randint(0, 3) if kind == "slack" else 0
        if side == 0:
            clock += da[i]
            ca[i] = clock + room
            i += 1
        else:
            clock += db[j]
            cb[j] = clock + room
            j += 1
        last = side
elif kind == "loose":
    s = rng.randint(0, 1000)
    da, db = arr(n, 1, 1000), arr(m, 1, 1000)
    ca, cb = [10**7] * n, [10**7] * m
elif kind == "full":
    s = 1000
    da, db = [1000] * n, [1000] * m
    ca, cb = [0] * n, [0] * m
    i = j = clock = 0
    last = -1
    while i < n or j < m:
        side = 0 if j == m or (i < n and last != 0) else 1
        clock += 1000 + (1000 if last >= 0 and last != side else 0)
        if side == 0:
            ca[i] = clock
            i += 1
        else:
            cb[j] = clock
            j += 1
        last = side
else:
    s = rng.randint(1, 30)
    da, db = arr(n, 500, 1000), arr(m, 500, 1000)
    ca, cb = [0] * n, [0] * m
    i = j = clock = 0
    last = -1
    while i < n or j < m:
        side = 0 if j == m or (i < n and rng.random() < 0.5) else 1
        clock += s if last >= 0 and last != side else 0
        if side == 0:
            clock += da[i]
            ca[i] = clock + rng.randint(0, 50)
            i += 1
        else:
            clock += db[j]
            cb[j] = clock + rng.randint(0, 50)
            j += 1
        last = side
print(n, m, s)
print(*da)
print(*ca)
print(*db)
print(*cb)
