import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["soap", "oil", "salt", "dal"] if kind != "many" else [f"item-{i}" for i in range(40)]
top = 1000 if kind == "many" else 25
rows = []
while len(rows) < q - 2:
    x = rng.random()
    item = rng.choice(pool)
    who = rng.choice("12")
    if x < 0.12:
        rows.append(f"put {rng.choice('ab')} {item} {rng.randint(0, top)}")
    elif x < 0.37:
        rows.append(f"left {who} {item}")
    elif x < 0.7:
        rows.append(f"sell {who} {item} {rng.choice([1, 2, 3, 5, 9, 10, 10, 11, 12, rng.randint(1, top)])}")
        if kind == "pair" and rng.random() < 0.6:
            rows.append(f"left {'2' if who == '1' else '1'} {item}")
    elif x < 0.82:
        rows.append(f"restock {who} {item} {rng.randint(1, top)}")
    elif x < 0.9:
        rows.append(f"use {who} {rng.choice('ab')}")
    else:
        rows.append(f"calls {rng.choice('ab')}")
rows = rows[: q - 2] + ["calls a", "calls b"]
print(q)
print("\n".join(rows))
