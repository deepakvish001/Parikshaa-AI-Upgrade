import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pages = ["start", "hostel", "mess", "fees"]
fields = {"stay": ["yes", "no"], "food": ["veg", "egg"], "bus": ["yes", "no"]}
if kind == "large":
    for f in ["name", "city", "room", "sport", "blood", "house"]:
        fields[f] = ["ten", "six", "two", "red"]
names = ["one", "two", "three", "four"] + (["five", "six", "seven", "eight"] if kind == "large" else [])
rows = []
def way():
    f = rng.choice(["stay", "food", "bus", "any"])
    v = "any" if f == "any" else rng.choice(fields[f])
    return f"way {rng.choice(pages)} {f} {v} {rng.choice(pages + ['end'] if rng.random() < 0.6 else pages[1:])}"
for p in pages:
    if len(rows) < q - 4:
        rows.append(f"way {p} any any {rng.choice(pages[1:])}")
while len(rows) < q - 4:
    x = rng.random()
    if x < 0.06:
        rows.append(way())
    elif x < 0.3:
        f = rng.choice(sorted(fields))
        rows.append(f"fill {f} {rng.choice(fields[f])}")
    elif x < 0.45:
        rows.append("forward")
    elif x < 0.6:
        rows.append(f"mark {rng.choice(names)}")
    elif x < 0.76:
        rows.append(f"back {rng.choice(names)}")
    elif x < 0.8:
        rows.append(f"use {rng.randint(1, 2)}" if kind != "one" else "marks")
    else:
        rows.append(rng.choice(["form", "form", "page", "marks", "asked"]))
rows += ["form", "page", "marks", "asked"]
print(q)
print("\n".join(rows))
