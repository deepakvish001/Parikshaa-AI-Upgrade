import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, pmode = A[1], A[2], A[3], A[4]
top = 10000
a = [0] * n
b = [0] * n
for i in range(n):
    if kind == "sides":
        if i < n // 2:
            a[i] = rng.randint(0, 5)
        else:
            b[i] = rng.randint(0, 5)
    elif kind == "big":
        if i % 2:
            a[i] = top
        else:
            b[i] = top
    else:
        a[i] = rng.randint(0, 4) if rng.random() < 0.6 else 0
        b[i] = rng.randint(0, 4) if rng.random() < 0.6 else 0
lanes = []
if n > 1:
    for j in range(m):
        if kind in ("path", "big") and j < n - 1:
            u, v = j + 1, j + 2
        elif kind == "star" and j < n - 1:
            u, v = 1, j + 2
        elif kind == "sides" and j < n - 1:
            u, v = j + 1, j + 2
        else:
            u, v = rng.sample(range(1, n + 1), 2)
        s = rng.randint(1, 5) if kind == "few" else rng.randint(1, 10**9)
        lanes.append((u, v, s))
full = min(sum(a), sum(b))
if pmode == "one":
    p = 1
elif pmode == "full":
    p = max(1, full)
elif pmode == "over":
    p = full + 1
elif pmode == "most":
    p = max(1, full * 9 // 10)
else:
    p = rng.randint(1, max(1, full))
print(n, len(lanes), p)
print(*a)
print(*b)
for u, v, s in lanes:
    print(u, v, s)
