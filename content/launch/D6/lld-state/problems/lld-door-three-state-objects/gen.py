import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["gate", "shop", "room1", "roof", "store"][: 2 if kind == "two" else 5]
rows, made = [], []
while len(rows) < q - 1:
    x = rng.random()
    if not made or x < (0.22 if kind == "jam" else 0.1):
        who = rng.choice(pool)
        if rng.random() < (0.8 if kind == "jam" else 0.3):
            rows.append(f"jammed {who} {rng.randint(1, 4 if kind != 'large' else 10)}")
        else:
            rows.append(f"door {who} {rng.choice(['open', 'closed', 'locked'])}")
        if who not in made:
            made.append(who)
    elif x < 0.85:
        verb = rng.choice(["open", "open", "open", "close"] if kind == "jam" else ["open", "open", "close", "lock", "unlock"])
        rows.append(f"{verb} {rng.choice(made)}")
    else:
        rows.append(f"state {rng.choice(made)}")
rows.append(f"state {rng.choice(made)}")
print(q)
print("\n".join(rows))
