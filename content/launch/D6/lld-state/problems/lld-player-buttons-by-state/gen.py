import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["bus", "gym", "home", "cafe"][: 2 if kind == "two" else 4]
rows, made = [], []
top = 100 if kind == "large" else 3
while len(rows) < q - 1:
    x = rng.random()
    if not made or x < (0.1 if len(made) < len(pool) else 0.03):
        who = rng.choice(pool)
        rows.append(f"player {who} {rng.randint(1, top)}")
        if who not in made:
            made.append(who)
    elif x < (0.3 if kind == "ads" else 0.16):
        rows.append(f"ad {rng.choice(made)} {rng.randint(1, 10 if kind == 'large' else 3)}")
    else:
        verb = rng.choice(["press", "skip", "skip", "hold"] if kind != "two" else ["press", "skip", "hold", "hold"])
        rows.append(f"{verb} {rng.choice(made)}")
rows.append(f"press {rng.choice(made)}")
print(q)
print("\n".join(rows))
