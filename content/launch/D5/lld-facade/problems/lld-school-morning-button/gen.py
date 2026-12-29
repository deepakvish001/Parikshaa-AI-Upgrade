import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["north", "south", "east"][:1 if kind == "one" else 3]
top = 20 if kind == "large" else 5
rooms = {}
rows = []
for n in names:
    rooms[n] = rng.randint(1, top)
    rows.append(f"school {n} {rooms[n]}")
while len(rows) < q - 1:
    n = rng.choice(names)
    x = rng.random()
    if x < 0.04:
        rooms[n] = rng.randint(1, top)
        rows.append(f"school {n} {rooms[n]}")
    elif x < 0.35:
        rows.append(f"start {n}")
    elif x < 0.5:
        rows.append(f"guard {n}")
    elif x < 0.8:
        rows.append(f"hand {n} {rng.randint(1, rooms[n])}")
    else:
        rows.append(f"night {n}")
rows.append(f"start {names[0]}")
print(len(rows))
print("\n".join(rows))
