import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
places = ["pune", "agra", "customs", "delhi", "kochi", "surat"]
rows, items, parcels, last, grown = [], [], [], {}, {}
def route():
    out = [rng.choice(places)]
    for _ in range(rng.randint(1, 5)):
        out.append(rng.choice([p for p in (places if rng.random() < 0.6 else ["customs", "goa"]) if p != out[-1]]))
    return out
def make():
    old = items and rng.random() < 0.1
    name = rng.choice(items) if old else f"b{len(items) + 1}"
    what = "envelope" if rng.random() < (0.5 if kind == "own" else 0.2) else "parcel"
    way = route()
    rows.append(f"{what} {name} {' '.join(way)}")
    if not old:
        items.append(name)
        if what == "parcel":
            parcels.append(name)
            last[name], grown[name] = way[-1], 0
            if rng.random() < 0.8:
                rows.append(f"stick {name}")
                rows.append(f"close {name}")
rows.append("parcel b1 pune customs agra")
items.append("b1")
parcels.append("b1")
last["b1"], grown["b1"] = "agra", 0
while len(rows) < q - 2:
    x = rng.random()
    near = parcels[-4:]
    if x < 0.1:
        make()
    elif x < 0.18 or (kind == "grow" and x < 0.28):
        name = rng.choice(near)
        if grown[name] < 10:
            last[name] = rng.choice([p for p in places if p != last[name]])
            grown[name] += 1
            rows.append(f"extend {name} {last[name]}")
    elif x < 0.38:
        rows.append(f"close {rng.choice(near)}")
    elif x < 0.43:
        rows.append(f"stick {rng.choice(near)}")
    elif x < 0.46:
        rows.append(f"open {rng.choice(near)}")
    elif x < 0.68:
        rows.append(f"send {rng.choice(items[-5:]) if rng.random() < 0.95 else 'nobody'}")
    elif x < (0.7 if len(items) > 40 else 0.78):
        rows.append("all")
    elif x < 0.95:
        rows.append(f"where {rng.choice(items[-5:]) if rng.random() < 0.95 else 'nobody'}")
    else:
        rows.append("moved")
rows += ["all", "moved"]
print(len(rows))
print("\n".join(rows))
