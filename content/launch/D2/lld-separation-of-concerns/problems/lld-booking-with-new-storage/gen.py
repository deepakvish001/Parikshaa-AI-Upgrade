import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rooms = ["hall", "court", "lab"][: 2 if kind != "wide" else 3]
ids = [f"g{i}" for i in range(1, 9 if kind != "wide" else 40)]
rows = []
if kind == "rows":
    rows.append("use rows")


def hours():
    if rng.random() < 0.06:
        return f"{rng.randint(5, 24)} {rng.randint(0, 5)}"
    start = rng.randint(0, 22)
    return f"{start} {min(24, start + rng.randint(1, 2 if kind == 'wide' else 5))}"


while len(rows) < q - 1:
    x = rng.random()
    if x < 0.32:
        rows.append(f"book {rng.choice(ids)} {rng.choice(rooms)} {hours()}")
    elif x < 0.5:
        rows.append(f"phone {rng.choice(ids)} {rng.choice(rooms)} {hours()}")
    elif x < 0.68:
        rows.append(f"move {rng.choice(ids)} {hours()}")
    elif x < 0.76:
        rows.append(f"cancel {rng.choice(ids)}")
    elif x < 0.92:
        rows.append(f"day {rng.choice(rooms)}")
    elif x < 0.97:
        rows.append("raw")
    else:
        rows.append(f"use {rng.choice(['memory', 'rows'])}")
rows.append(f"day {rooms[0]}")
print(q)
print("\n".join(rows))
