import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
keys = ["stock", "price", "seats"]
rows, noted = ["begin", "note first", "save"], 1
while len(rows) < q - 3:
    x = rng.random()
    if x < 0.03:
        rows.append(f"use {rng.randint(1, 2)}")
    elif x < 0.13:
        rows.append("begin")
    elif x < 0.23:
        rows.append(f"set {rng.choice(keys)} {rng.randint(1, 1000000 if kind == 'large' else 50)}")
    elif x < 0.48:
        noted += 1
        rows.append(f"note e{noted}")
    elif x < 0.6:
        rows.append("save")
    elif x < (0.7 if kind == "cancel" else 0.63):
        rows.append("cancel")
    elif x < 0.72:
        rows.append(f"get {rng.choice(keys)}")
    elif x < 0.8:
        k = rng.choice(["down", "lost", "up"] if kind != "lost" else ["lost", "lost", "down", "up"])
        rows.append(f"line {k} {rng.randint(0, 3)}")
    elif x < 0.93:
        rows.append("deliver")
    elif x < 0.96:
        rows.append("waiting")
    else:
        rows.append(f"direct {rng.randint(1, noted + 2)} hand")
rows += ["waiting", "line up 0", "deliver"]
print(q)
print("\n".join(rows))
