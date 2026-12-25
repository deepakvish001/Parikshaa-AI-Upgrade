import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
rows = []
for i in range(q):
    ask = rng.random() < 0.5
    if kind == "askfirst":
        ask = i < q // 2
    if kind in ("half", "heavy", "faredge"):
        ask = i >= q // 2
    if kind == "small":
        x, y, d = rng.randint(1, 6), rng.randint(1, 6), rng.randint(0, 6)
    elif kind == "onetile":
        x, y, d = 3, 3, rng.randint(0, 2)
    elif kind == "line":
        x, y, d = rng.randint(1, 20), 1, rng.randint(0, 8)
    elif kind == "diag":
        x = rng.randint(1, 12)
        y = x
        d = rng.randint(0, 10)
    elif kind == "heavy":
        x, y, d = rng.randint(1, 1000000), rng.randint(1, 1000000), 2000000
    elif kind == "faredge":
        t = rng.randint(0, 1000)
        x, y, d = 1000000 - t, 1000 + t, 0
        if ask:
            x, y, d = 1, 1, 1000999 - rng.choice((0, 0, 1))
    elif kind == "corners":
        x, y = rng.choice((1, 1000000)), rng.choice((1, 1000000))
        d = rng.choice((0, 999998, 999999, 1999998, 2000000))
    else:
        x, y, d = rng.randint(1, 1000000), rng.randint(1, 1000000), rng.randint(0, 1200000)
    rows.append((2, x, y, d) if ask else (1, x, y))
if not any(r[0] == 2 for r in rows):
    rows[-1] = (2, 3, 3, 3)
print(q)
for r in rows:
    print(*r)
