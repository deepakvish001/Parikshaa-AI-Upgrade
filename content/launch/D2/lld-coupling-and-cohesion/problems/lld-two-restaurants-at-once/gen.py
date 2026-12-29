import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
dishes = ["poha", "idli", "thali", "chai", "dosa"]
top = 10000 if kind == "large" else 90
rows = ["menu m1", "menu m2", "cashier t1", "cashier t2", "diary d1"]
for m in ("m1", "m2"):
    for dish in dishes[:3]:
        if rng.random() < 0.8:
            rows.append(f"price {m} {dish} {rng.randint(1, top)}")
size = (lambda: rng.randint(20, 100)) if kind == "large" else (lambda: rng.randint(1, 5))
rows.append(f"kitchen k1 m1 {'d1' if kind == 'diary' else 't1'} {size()}")
rows.append(f"kitchen k2 {rng.choice(['m2', 'm2', 'm1'])} t2 {size()}")
rows.append(f"kitchen k3 {rng.choice(['m1', 'm2'])} {rng.choice(['t1', 't2', 'd1'])} {size()}")
tables = 50 if kind == "large" else 3
while len(rows) < q - 2:
    x = rng.random()
    k = rng.choice(["k1", "k2", "k3"])
    m = rng.choice(["m1", "m2"])
    t = rng.choice(["t1", "t2"])
    table = rng.randint(1, tables)
    if x < 0.38:
        rows.append(f"order {k} {table} {rng.choice(dishes)}")
    elif x < 0.6:
        rows.append(f"cook {k}")
    elif x < 0.72:
        rows.append(f"price {m} {rng.choice(dishes)} {rng.randint(1, top)}")
    elif x < 0.77:
        rows.append(f"remove {m} {rng.choice(dishes)}")
    elif x < 0.8:
        rows.append(f"ask {m} {rng.choice(dishes)}")
    elif x < 0.85:
        rows.append(f"cancel {k} {table}")
    elif x < 0.89:
        rows.append(f"waiting {k}")
    elif x < 0.94:
        rows.append(f"due {t} {table}")
    elif x < 0.98:
        rows.append(f"pay {t} {table}")
    else:
        rows.append(f"cash {t}")
rows += ["cash t1", "cash t2"]
print(len(rows))
print("\n".join(rows))
