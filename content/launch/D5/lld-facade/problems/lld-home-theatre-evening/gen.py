import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["red", "blue", "attic"][:1 if kind == "one" else 3]
films = ["sholay", "lagaan", "don2", "kids1"]
rows = ["hall " + names[0]]
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.15:
        rows.append("hall " + rng.choice(names))
    elif x < 0.38:
        rows.append("start " + rng.choice(films))
    elif x < 0.62:
        rows.append("stop")
    elif x < 0.74:
        rows.append(f"lights {rng.choice([0, 10, 40, 100, rng.randint(0, 100)])}")
    else:
        rows.append(rng.choice(["projector", "sound"]))
rows += ["start don2", "stop"]
print(len(rows))
print("\n".join(rows))
