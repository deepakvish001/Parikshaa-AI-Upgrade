import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
regions = ["delhi", "kochi", "pune", "assam"]
names = ["asha", "ravi", "meena", "john"]
top = 500 if kind == "large" else 14
rows, kits, known = [], 0, set()
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.3 if kind == "change" else 0.14) or not known:
        region = rng.choice(regions)
        k = rng.choice(["north", "south", "own"])
        rows.append(f"{k} {region}" + (f" {rng.randint(1, 100)}" if k == "own" else ""))
        known.add(region)
    elif x < 0.42:
        region = rng.choice(regions + ["goa"])
        rows.append(f"pack {region} {rng.choice(names)} {rng.randint(1, top)}")
        kits += region in known
    else:
        number = rng.randint(max(1, kits - 4), kits + 1) if rng.random() < 0.7 else rng.randint(1, kits + 1)
        k = rng.choice(["more", "price", "price", "open"])
        rows.append(f"{k} {number}" + (f" {rng.randint(1, top)}" if k == "more" else ""))
rows.append("price 1")
print(q)
print("\n".join(rows))
