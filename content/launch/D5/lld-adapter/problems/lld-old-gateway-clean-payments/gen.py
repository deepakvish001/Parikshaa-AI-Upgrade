import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["tea", "books", "shoes"][: 1 if kind == "one" else 3]
orders = [f"o{i}" for i in range(1, 7 if q <= 200 else 60)]
top = 1000000 if kind == "rich" else 900
rows, have = [], []
while len(rows) < q - 1:
    x = rng.random()
    if not have or x < 0.06:
        s = rng.choice([n for n in names if n not in have] or names)
        have.append(s)
        rows.append(f"shop {s} {rng.randint(0, top)}")
        continue
    s = rng.choice(have)
    if x < 0.56:
        r = rng.choice([0, 1, 99999, 100000, rng.randint(1, 200000)]) if rng.random() < 0.12 else rng.randint(1, 60000 if kind == "rich" else 250)
        rows.append(f"pay {s} {rng.choice(orders)} {r}")
    elif x < 0.68:
        rows.append(f"busy {s} {rng.randint(1, 5)}")
    elif x < 0.76:
        rows.append(f"fault {s}")
    elif x < 0.89:
        rows.append(f"collected {s}")
    else:
        rows.append(f"log {s}")
rows.append(f"collected {rng.choice(have)}")
print(q)
print("\n".join(rows))
