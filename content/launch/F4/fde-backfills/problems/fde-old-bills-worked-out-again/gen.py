import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
months = ["2024-%02d" % m for m in range(1, 13)] + ["2025-%02d" % m for m in range(1, 13)]


def price(orders, day, units):
    best = None
    for o in orders:
        if o["from"] <= day and (best is None or (o["from"], o["signed"]) > (best["from"], best["signed"])):
            best = o
    if best is None:
        return None
    total, low = best["fixed"], 0
    for upto, p in best["slabs"]:
        high = units if upto is None else min(units, upto)
        total += (high - low) * p
        low = high
    return total


print(t)
for _ in range(t):
    orders, pairs = [], set()
    starts = rng.sample(range(0, 20), 3 if kind == "same" else 6)
    for _ in range(rng.randint(1, 12 if n > 20 else 5)):
        f = rng.choice(starts)
        late = rng.randint(0, 4) if kind in ("late", "same") else rng.choice([-1, -1, 0, 0, 2])
        s = min(23, max(0, f + late))
        pair = (months[f] + "-01", months[s] + rng.choice(["-01", "-10", "-20"]))
        if pair in pairs:
            continue
        pairs.add(pair)
        cuts = sorted(rng.sample([30, 50, 100, 150, 200, 300, 500], rng.randint(0, 4)))
        slabs = [[c, rng.randint(0, 900)] for c in cuts] + [[None, rng.randint(0, 2000)]]
        orders.append({"signed": pair[1], "from": pair[0], "fixed": rng.choice([0, 5000, rng.randint(0, 100000)]), "slabs": slabs})
    rng.shuffle(orders)
    bills = []
    for i in range(rng.randint(0, n)):
        m = rng.randint(0, 22)
        read = months[m] + rng.choice(["-01", "-15", "-28"])
        printed = months[min(23, m + rng.choice([0, 0, 1]))] + rng.choice(["-28", "-28", "-10", "-20", "-01"])
        printed = max(read, printed)
        units = rng.choice([0, 30, 50, 51, 100, 200, rng.randint(0, 600), rng.randint(0, 20000)])
        amount = price([o for o in orders if o["signed"] <= printed], read, units)
        if amount is None:
            amount = price(orders, read, units) or 5000
        elif rng.random() < 0.15:
            amount += rng.choice([1, 100, -min(100, amount)])
        bills.append({"id": "C%d" % (i + 1), "read_on": read, "printed_on": printed, "units": units, "amount": amount})
    print(json.dumps({"orders": orders, "bills": bills}))
