import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
top = 20 if kind == "small" else 10**6
rows = []
for i in range(m):
    if kind == "equal":
        rows.append((500, rng.randint(1, 5)))
    elif kind == "two":
        rows.append((rng.choice((3, 900000)), rng.randint(1, 10000)))
    elif kind == "heavy":
        rows.append((10**6 - rng.randint(0, 1000), 10000))
    elif kind == "rare":
        rows.append((10**6, 1) if i == 0 else (rng.randint(0, 100), 10000))
    elif kind == "distinct":
        rows.append((i * (10**6 // m), rng.randint(1, 10000)))
    elif kind == "small":
        rows.append((rng.randint(0, top), rng.randint(1, 4)))
    else:
        rows.append((rng.randint(0, top), rng.randint(1, 10000)))
rng.shuffle(rows)
for v, w in rows:
    print(v, w)
values = [v for v, _ in rows]
spread = max(values) - min(values)
cards = sum(w for _, w in rows)
costs = []
for _ in range(q):
    pick = rng.randrange(6)
    if kind == "distinct":
        costs.append(rng.randint(0, 50))
    elif pick == 0:
        costs.append(0)
    elif pick == 1:
        costs.append(rng.randint(0, min(10**6, 2 * spread + 2)))
    elif pick == 2:
        costs.append(rng.randint(0, 3))
    elif pick == 3:
        x = rng.choice(values)
        need_ = sum(w * (v - x) for v, w in rows[:200] if v > x)
        costs.append(need_ // cards)
    elif pick == 4 and kind != "small":
        costs.append(10**6 - rng.randint(0, 5))
    else:
        costs.append(rng.randint(0, min(10**6, spread // 3 + 1)))
print(*costs)
