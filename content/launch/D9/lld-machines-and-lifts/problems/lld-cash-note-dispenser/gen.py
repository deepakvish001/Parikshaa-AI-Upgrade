import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
values = []


def new():
    global values
    room = rng.randint(20, 60) if kind == "large" else rng.randint(2, 12)
    slip = rng.randint(3000, 5000) if kind == "large" else rng.randint(6, 25) * 100
    rows.append(f"new {room} {slip} {rng.randint(4, 10) * 5000 if kind == 'large' else rng.randint(15, 60) * 100}")
    values = rng.choice([[500, 200, 100], [500, 200], [500, 200, 50], [300, 200, 70], [200, 150, 90, 20], [500, 200, 100, 50, 20]])
    for v in values:
        if len(rows) < q - 1:
            rows.append(f"load {v} {rng.randint(1, 60 if kind == 'large' else 6)}")


new()
cards = ["asha", "ravi", "meena", "card-7"]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.015:
        new()
    elif x < 0.17:
        rows.append(f"load {rng.choice(values)} {rng.choice([0, 1, 2, 3, 5, 9, 40 if kind == 'large' else 15])}")
    elif x < 0.6:
        few = sum(rng.choice(values) for _ in range(rng.randint(1, 14 if kind == "large" else 5)))
        amount = few if rng.random() < 0.85 else rng.randint(1, 30) * 50 + rng.choice([0, 0, 5, 10])
        rows.append(f"take {rng.choice(cards)} {amount}")
    elif x < (0.72 if kind == "jam" else 0.66):
        rows.append(f"jam {rng.choice(values)}")
    elif x < 0.78:
        rows.append(f"fix {rng.choice(values)}")
    elif x < 0.84:
        rows.append(f"notes {rng.choice(values + [10])}")
    elif x < 0.9:
        rows.append("total")
    elif x < 0.97:
        rows.append(f"left {rng.choice(cards)}")
    else:
        rows.append("day")
rows.append("total")
print(q)
print("\n".join(rows))
