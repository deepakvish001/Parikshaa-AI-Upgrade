import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
pieces = ["vase", "coin", "drum", "mask", "sword", "map"] + (["e%d" % i for i in range(30)] if big else [])
rooms = ["east", "west", "attic"]
rows = []
for p in pieces[:-1]:
    rows.append(f"piece {p} {rng.randint(1, 100000 if big else 90)}")
for r in rooms[:2]:
    rows.append(f"open {r} {rng.randint(5, 20) if big else rng.randint(1, 3)}")
now = 1
while len(rows) < q - 1:
    x = rng.random()
    p, r = rng.choice(pieces), rng.choice(rooms)
    if x < 0.02:
        rows.append(f"piece {p} {rng.randint(1, 90)}")
    elif x < 0.1:
        rows.append(f"open {r} {rng.randint(5, 20) if big else rng.randint(1, 3)}")
    elif x < 0.4:
        rows.append(f"show {p} {r} {min(1000, now + rng.randint(0, 4))}")
    elif x < 0.58:
        rows.append(f"move {p} {r}")
    elif x < 0.68:
        rows.append(f"price {p} {rng.randint(1, 100000 if big else 90)}")
    elif x < 0.82:
        rows.append(f"value {r}")
    elif x < (0.86 if kind == "close" else 0.95):
        rows.append(f"day {now}")
        now = min(1000, now + rng.randint(0, 2))
    else:
        rows.append(f"close {r}")
rows.append("day 1000")
print(q)
print("\n".join(rows))
