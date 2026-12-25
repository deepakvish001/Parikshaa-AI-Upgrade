import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

days, m, n, kind = A[1], A[2], A[3], A[4]
k = [1] * m
for _ in range(n - m):
    k[rng.randrange(m)] += 1
fee = rng.randint(1, 4)
top = 12
if kind == "big":
    fee, top = 1, 10**9
if kind == "costly":
    fee = 9
if kind in ("slide", "ends", "short", "ownshort") and days > 1000:
    fee, top = 1000, 10**9
print(days, fee, m)
own = rng.sample(range(1, days + 1), n) if kind.startswith("own") else []
for c in range(m):
    w = top if kind == "big" else rng.randint(1, top)
    print(w, k[c])
    row = []
    span = rng.randint(0, max(0, days // 4))
    lastday = rng.randint(1, days)
    base = rng.randint(1, days)
    for j in range(k[c]):
        if kind == "short":
            a = rng.randint(1, days)
            b = min(days, a + rng.randint(0, 2))
        elif kind == "ownshort":
            a = own.pop()
            b = min(days, a + rng.randint(0, 9))
        elif kind == "ownfar":
            a = own.pop()
            b = rng.randint(a, days)
        elif kind == "slide":
            a = rng.randint(1, days - span)
            b = a + span
        elif kind == "ends":
            b = lastday
            a = rng.randint(1, b)
        elif kind == "nest":
            a = max(1, base - j)
            b = min(days, base + j)
        elif kind == "same":
            a = base
            b = min(days, base + span)
        elif kind == "gap":
            a = min(days, max(1, base + (j % 2) * 3 - 1))
            b = min(days, a + rng.randint(0, 1))
        else:
            a, b = sorted((rng.randint(1, days), rng.randint(1, days)))
        row += [a, b]
    print(*row)
