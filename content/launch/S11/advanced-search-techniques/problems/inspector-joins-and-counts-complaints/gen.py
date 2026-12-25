import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
def rng_pair():
    x, y = rng.randint(1, n), rng.randint(1, n)
    return min(x, y), max(x, y)
top = 4
if kind in ("big", "heavy", "never", "late"):
    top = 10**6
ev = []
for d in range(m):
    x, y = rng_pair()
    if kind == "point":
        y = x
    if kind == "heavy":
        x, y = 1, n
    w = 10**6 if kind == "heavy" else rng.randint(1, top)
    ev.append((x, y, w))
print(n, m, q)
for e in ev:
    print(*e)
for j in range(q):
    l, r = rng_pair()
    s = rng.randint(1, m)
    if kind in ("heavy", "late"):
        s = rng.randint(max(1, m // 2), m)
    if kind == "early":
        s = rng.randint(1, min(m, 2))
    if kind in ("never", "big", "heavy", "late"):
        l = rng.randint(1, max(1, n // 10))
        r = rng.randint(n - n // 10, n) if n >= 10 else n
    total = 0
    end = rng.randint(s, m)
    if m * q <= 100000 or kind == "exact":
        for d in range(s - 1, end):
            x, y, w = ev[d]
            total += w * max(0, min(r, y) - max(l, x) + 1)
        need = max(1, total + rng.choice([0, 0, 1, -1]))
    else:
        x_mean = top // 2 + 1
        need = max(1, (end - s + 1) * x_mean * (r - l + 1) // 2)
    if kind == "never" and j % 2:
        need = 10**14
    print(l, r, s, min(need, 10**14))
