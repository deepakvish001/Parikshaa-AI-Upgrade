import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, q, kind = A[1], A[2], A[3], A[4]
if kind == "full":
    a = [rng.randint(0, 1) for _ in range(n)]
    b = [n] * m
elif kind == "willing":
    a = [m] * n
    b = arr(m, max(0, n - 2), n)
elif kind == "skew":
    big = max(1, n // 5)
    a = [m if i < big else rng.randint(0, min(2, m)) for i in range(n)]
    rng.shuffle(a)
    wide = max(1, m // 4)
    b = [rng.randint(max(0, n - 2), n) if j < wide else rng.randint(0, min(3, n)) for j in range(m)]
    rng.shuffle(b)
elif kind == "equal":
    x = rng.randint(0, m)
    y = min(n, max(0, x * n // m))
    a = [x] * n
    b = [y] * m
elif kind == "zero":
    a = [0] * n
    b = [0] * m
else:
    a = arr(n, 0, m)
    b = arr(m, 0, n)
print(n, m, q)
print(*a)
print(*b)
hot = (rng.randrange(n), rng.randrange(m))
for x in range(q):
    t = rng.randint(1, 2)
    vals, top = (a, m) if t == 1 else (b, n)
    k = rng.randrange(len(vals))
    if kind in ("equal", "skew") and rng.random() < 0.3:
        k = hot[t - 1]
    if vals[k] == 0:
        c = 1
    elif vals[k] == top:
        c = -1
    else:
        up = 0.5
        if kind == "zero":
            up = 0.8 if t == 2 else 0.3
        c = 1 if rng.random() < up else -1
    vals[k] += c
    print(t, k + 1, c)
