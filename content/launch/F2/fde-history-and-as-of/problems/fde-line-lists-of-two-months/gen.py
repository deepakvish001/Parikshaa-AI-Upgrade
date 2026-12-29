# Args: seed lines. Prints INSERTs for the two lists: most lines the same, some added, removed, moved, repriced or without a price.
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
PLANS = {"HOME40": 499, "HOME60": 499, "HOME100": 799, "SHOP200": 1499, "GAMER": 1999, "STAFF": 0}
q = lambda v: "NULL" if v is None else str(v)


def price(plan):
    return rng.choice([PLANS[plan]] * 5 + [None, 0, PLANS[plan] - 100])


nov, dec = [], []
for i in range(1, n + 1):
    line, plan = f"L-{i}", rng.choice(sorted(PLANS))
    old = price(plan)
    r = rng.random()
    if r < 0.95:
        nov.append((line, plan, old))
    if r > 0.06:
        to = rng.choice(sorted(PLANS)) if rng.random() < 0.15 else plan
        dec.append((line, to, price(to) if to != plan or rng.random() < 0.2 else old))
for name, rows in (("lines_1_nov", nov), ("lines_1_dec", dec)):
    rng.shuffle(rows)
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(f"('{a}', '{b}', {q(c)})" for a, b, c in rows[i:i + 400]) + ";")
