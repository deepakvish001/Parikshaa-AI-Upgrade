import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
names = ["main", "east", "west"]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08:
        rows.append("hostel " + rng.choice(names))
    elif x < 0.18:
        rows.append(f"step {rng.choice([1, 2, 5, 7, 10, 25, 50]) if kind != 'large' else rng.randint(1, 100)}")
    elif x < 0.25:
        rows.append(f"rate {rng.randint(1, 5 if kind != 'large' else 50)}")
    elif x < 0.32:
        rows.append(f"free {rng.randint(0, 7 if kind != 'large' else 30)}")
    elif x < 0.38:
        rows.append("asked")
    else:
        desk = rng.choice(["library", "mess"] if kind != "mess" else ["mess", "mess", "library"])
        days = rng.choice([0, 3, 4, 14, 15, 33, 34, rng.randint(0, 40)]) if kind != "large" else rng.randint(0, 365)
        rows.append(f"{desk} {days}")
rows.append("asked")
print(q)
print("\n".join(rows))
