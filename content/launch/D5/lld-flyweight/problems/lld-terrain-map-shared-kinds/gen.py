import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["mud", "sand", "road", "grass", "ice"]
top = 20 if kind == "large" else 4
rows = []
known = []
maps = {}
def new_kind():
    n = rng.choice(names)
    if n not in known:
        known.append(n)
    rows.append(f"define {n} {rng.choice('abcdefgh')} {rng.randint(1, 1000 if kind == 'large' else 9)}")
def new_map():
    i = rng.choice(["north", "south", "east"])
    maps[i] = (rng.randint(1, top), rng.randint(1, top))
    rows.append(f"map {i} {maps[i][0]} {maps[i][1]} {rng.choice(known)}")
if q > 6:
    rows.append("tax mud 3")
    new_kind()
    new_map()
while len(rows) < q - 1:
    x = rng.random()
    i = rng.choice(sorted(maps))
    r, c = maps[i]
    if x < 0.12:
        new_kind()
    elif x < (0.3 if kind == "derive" else 0.17):
        n, f = rng.choice(names), rng.choice(names)
        rows.append(f"derive {n} {f}")
        if f in known and n not in known:
            known.append(n)
    elif x < 0.36:
        rows.append(f"tax {rng.choice(names)} {rng.randint(1, 9)}")
    elif x < 0.39:
        new_map()
    elif x < 0.6:
        rows.append(f"set {i} {rng.randint(1, r + 1)} {rng.randint(1, c + 1)} {rng.choice(names)}")
    elif x < 0.72:
        rows.append(f"row {i} {rng.randint(1, r)}")
    elif x < 0.84:
        rows.append(f"cost {i} {rng.randint(1, r)} {rng.randint(1, c)}")
    else:
        rows.append(f"total {i}")
rows.append(f"total {sorted(maps)[0]}")
print(q)
print("\n".join(rows))
