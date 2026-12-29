import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["tape", "gauze", "balm", "scissors", "mask"]
if kind == "wide":
    pool += [f"part-{i}" for i in range(40)]
rows = ["kit k1"]
kits = 1
while len(rows) < q - 1:
    x = rng.random()
    k = f"k{rng.randint(max(1, kits - 3), kits)}"
    item = rng.choice(pool)
    if x < 0.03:
        kits += 1
        rows.append(f"kit k{kits}")
    elif x < 0.13:
        kits += 1
        rows.append(f"clone {k} k{kits}")
    elif x < 0.4:
        rows.append(f"add {k} {item} {rng.randint(1, 1000 if kind == 'wide' else 9)}")
    elif x < 0.6:
        rows.append(f"use {k} {item} {rng.randint(1, 400 if kind == 'wide' else 4)}")
    elif x < 0.68:
        rows.append(f"remove {k} {item}")
    else:
        rows.append(f"items {k}")
rows.append(f"items k{kits}")
print(q)
print("\n".join(rows))
