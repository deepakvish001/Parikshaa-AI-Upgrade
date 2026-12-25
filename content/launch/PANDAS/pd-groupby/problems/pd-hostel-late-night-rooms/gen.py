import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
print(t)
left = total
for i in range(t):
    n = left if i == t - 1 else rng.randint(1, max(1, 2 * left // (t - i) - 1))
    n = max(1, min(n, left - (t - 1 - i)))
    left -= n
    rooms = {"one": 1, "solo": 1000, "few": 3}.get(kind, max(1, n // 3))
    pool = rng.sample(range(1, 1001), min(rooms, 1000))
    rows = []
    for j in range(n):
        room = pool[j % len(pool)] if kind == "solo" else rng.choice(pool)
        late = 0 if kind == "zero" else rng.randint(0, 3 if kind in ("exact", "few") else 30)
        rows.append((room, late))
    totals = {}
    for room, late in rows:
        totals[room] = totals.get(room, 0) + late
    if kind == "exact":
        limit = rng.choice(list(totals.values()))
    elif kind == "high":
        limit = 100000
    elif kind == "zero":
        limit = 0
    elif kind == "one":
        limit = sum(totals.values())
    else:
        limit = rng.randint(0, max(totals.values()) + 1)
    print(n, limit)
    for j, (room, late) in enumerate(rows):
        print(f"s{j}", room, late)
