import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena"][: 1 if kind == "one" else 3]
houses = ["7", "12-b", "h-4-2", "301"]
streets = ["lake-road", "mg_road", "station", "3rd-cross"]
towns = ["pune", "new-delhi", "navi-mumbai", "sector-17-a", "kochi"]
pins = ["110001", "411001", "682001", "560034"]


def lines():
    return f"{rng.choice(houses)},{rng.choice(streets)} {rng.choice(towns).upper()}-{rng.choice(pins)}"


rows, wraps = [], {}
while len(rows) < q - 1:
    x = rng.random()
    if not wraps or x < 0.05:
        n = rng.choice(names)
        wraps[n] = 0
        rows.append(f"card {n} {lines()}")
        continue
    n = rng.choice(sorted(wraps))
    if x < 0.4:
        f = rng.choice(["house", "street", "town", "town", "pin", "pin", "state" if kind != "deep" else "town"])
        v = rng.choice({"house": houses, "street": streets, "town": towns, "state": towns}.get(f) or pins + ["011001", "4110011", "41100", "41-001", "pune"])
        rows.append(f"change {n} {f} {v}")
    elif x < 0.5:
        rows.append(f"lines {n} {lines()}")
    elif x < 0.6:
        rows.append(f"paper {n} {lines()}")
    elif x < (0.75 if kind == "deep" else 0.64):
        if wraps[n] < 20:
            wraps[n] += 1
            rows.append(f"wrap {n}")
    else:
        rows.append(f"{rng.choice(['old', 'new', 'new', 'writes'])} {n}")
rows.append(f"new {rng.choice(sorted(wraps))}")
print(q)
print("\n".join(rows))
