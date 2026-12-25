import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, vmax, kind = A[1], A[2], A[3], A[4]
if kind == "equal":
    x = rng.randint(1, vmax)
    v = [x] * n
elif kind == "two":
    x, y = rng.randint(1, vmax), rng.randint(1, vmax)
    v = [rng.choice([x, y]) for _ in range(n)]
elif kind == "powers":
    top = vmax.bit_length() - 1
    v = [1 << (i % (top + 1)) for i in range(n)]
elif kind == "chain":
    v = []
    s = rng.randint(1, 3)
    cur = 0
    while len(v) < n:
        x = cur + s if rng.random() < 0.7 else cur + s + rng.randint(1, 2)
        if x > vmax:
            cur = 0
            continue
        v.append(x)
        cur += x
    if rng.random() < 0.5:
        rng.shuffle(v)
elif kind == "high":
    v = arr(n, max(1, vmax - 3), vmax)
elif kind == "spread":
    v = [rng.randint(1, max(1, vmax >> rng.randrange(vmax.bit_length()))) for _ in range(n)]
else:
    v = arr(n, 1, vmax)
print(n, q)
print(*v)
for k in range(q):
    if kind in ("equal", "high") and k % 2 == 0 or rng.random() < 0.25:
        l, r = 1, n
        if rng.random() < 0.5 and n > 1:
            l = rng.randint(1, max(1, n // 20))
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
        l, r = min(l, r), max(l, r)
    s = sum(v[l - 1:r]) if n <= 100 else (r - l + 1) * (sum(v[l - 1:l + 20]) // len(v[l - 1:l + 20]))
    pick = rng.random()
    if pick < 0.25:
        t = rng.randint(1, min(10**14, 2 * vmax))
    elif pick < 0.45:
        t = s + rng.randint(-2, 3)
    elif pick < 0.6:
        t = v[rng.randint(l, r) - 1] + rng.randint(-1, 1)
    elif pick < 0.8:
        t = rng.randint(1, 2 * s + 5)
    else:
        t = 10**14 if n > 100 else s + rng.randint(1, vmax)
    print(l, r, max(1, min(10**14, t)))
