import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["asha", "bina", "chetan", "dev"] if kind != "large" else [f"p{i}" for i in range(1, 13)]
orders = ["o1", "o2", "o3"]
states = ["packed", "sent", "late", "home"]
rows = []
while len(rows) < q - 3:
    x = rng.random()
    if x < (0.16 if kind != "large" else 0.3):
        rows.append(f"follow {rng.choice(orders)} {rng.choice(people)}")
    elif x < 0.45:
        rows.append(f"change {rng.choice(orders)} {rng.choice(states if kind != 'same' else states[:2])}")
    elif x < (0.68 if kind == "off" else 0.58):
        rows.append(f"off {rng.choice(people)}")
    elif x < 0.72:
        rows.append(f"on {rng.choice(people)}")
    elif x < 0.82:
        rows.append("retry")
    elif x < 0.88:
        rows.append("waiting")
    else:
        rows.append("log")
rows += ["retry", "log", "waiting"]
print(q)
print("\n".join(rows))
