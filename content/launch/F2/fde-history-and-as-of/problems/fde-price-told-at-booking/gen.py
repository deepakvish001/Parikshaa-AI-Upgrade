# Args: seed plans bookings. Prints INSERTs: price periods with holes, one-day offers and '' ends, then bookings near the edges.
import datetime
import random
import sys

seed, plans, bookings = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
day = datetime.timedelta(days=1)
prices, edges = [], {}
for p in range(1, plans + 1):
    code = f"NET{p:03d}"
    at = datetime.date(2025, 1, 1) + day * rng.randint(0, 90)
    edges[code] = []
    for k in range(rng.randint(1, 9)):
        end = at + day * rng.choice([0, 0, 13, 30, rng.randint(1, 200)])
        prices.append([code, at, f"'{end}'", rng.randrange(299, 2500, 50)])
        edges[code] += [at - day, at, end, end + day]
        at = end + day * rng.choice([1, 1, 1, rng.randint(2, 20)])
    prices[-1][2] = rng.choice(["NULL", "''", prices[-1][2]])
rng.shuffle(prices)
out = [f"({i}, '{c}', '{a}', {b}, {r})" for i, (c, a, b, r) in enumerate(prices, 1)]
print("INSERT INTO price_list VALUES\n" + ",\n".join(out) + ";")
rows = []
for b in range(1, bookings + 1):
    code = rng.choice(sorted(edges))
    if rng.random() < 0.5:
        on = rng.choice(edges[code])
    else:
        on = datetime.date(2025, 1, 1) + day * rng.randint(0, 1200)
    fitted = "NULL" if rng.random() < 0.2 else f"'{on + day * rng.randint(0, 25)}'"
    rows.append(f"({b}, '{code}', '{on}', {fitted})")
rng.shuffle(rows)
for i in range(0, len(rows), 400):
    print("INSERT INTO bookings VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
