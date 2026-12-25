import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"big": 100000, "tight": 5, "zero": 2}.get(kind, 20)
print(n, q)
print(*[rng.randint(0, top) if kind != "big" else 100000 for _ in range(n)])
left = 10000
for i in range(q):
    k = max(1, min(rng.randint(1, 100 if kind == "long" else 5), left - (q - i - 1)))
    left -= k
    row = [k]
    for _ in range(k):
        tray = rng.randint(1, n if kind != "same" else 1)
        qty = rng.randint(1, max(1, top // 2))
        if kind == "big":
            qty = rng.randint(1, 1000)
        if kind == "long":
            qty = 1
        bad = rng.randint(1, 100)
        if bad <= (1 if kind in ("long", "big") else 8):
            tray = rng.choice([0, n + 1, -1000, 100000])
        elif bad <= (2 if kind in ("long", "big") else 16):
            qty = rng.choice([0, -1, -1000])
        row += [tray, qty]
    print(*row)
