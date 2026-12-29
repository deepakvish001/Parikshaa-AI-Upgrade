import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
drivers, reports = [], []
items = ["tea", "rice", "dal", "oil", "salt"]
top = 60 if kind == "large" else 9
while len(rows) < q - 1:
    x = rng.random()
    if not drivers or (len(drivers) < 4 and x < 0.06):
        d = f"d{len(drivers) + 1}"
        rows.append(f"driver {d} {rng.choice(['none', 'days', 'sum', 'both'] if kind != 'own' else ['none', 'sum'])}")
        drivers.append(d)
    elif len(reports) < 2 or (len(reports) < 6 and x < 0.12):
        r = f"r{len(reports) + 1}"
        d = rng.choice(drivers)
        rows.append(f"total {r} {d}" if len(reports) % 2 else f"top {r} {d} {rng.randint(1, 3)}")
        reports.append(r)
    elif x < 0.15:
        rows.append(f"learn {rng.choice(drivers)} {rng.choice(['days', 'sum'])}")
    elif x < 0.6:
        amount = rng.randint(1, 10000) if kind == "large" else 10 * rng.randint(1, 4)
        rows.append(f"sale {rng.choice(reports)} {rng.randint(1, top)} {rng.choice(items)} {amount}")
    elif x < 0.96:
        first = rng.randint(1, top)
        last = min(1000, first + rng.randint(0, 20 if kind == "large" else 4))
        rows.append(f"{rng.choice(['lines', 'lines', 'lines', 'rows', 'sum'])} {rng.choice(reports)} {first} {last}")
    else:
        rows.append(f"dump {rng.choice(drivers)}")
if not drivers:
    rows, q, drivers = ["driver d1 none"], 2, ["d1"]
rows.append(f"dump {rng.choice(drivers)}")
print(q)
print("\n".join(rows))
