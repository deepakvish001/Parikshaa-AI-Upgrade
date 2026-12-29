import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, limit, kind = A[0], A[1], A[2], A[3]
items = ["rope", "lamp", "map", "key"]
slots = ["cave", "fort", "lake", "hill", "road", "well"][:max(3, min(6, limit + 2))]
rows = []
big = kind == "large"
lock = 0.16 if kind == "lock" else 0.07
while len(rows) < q - 3:
    x = rng.random()
    s = rng.choice(slots)
    if x < 0.2:
        y = rng.random()
        if y < (0.3 if big else 0.55):
            rows.append(f"pick {rng.choice(items)}")
        elif y < 0.75:
            rows.append(f"drop {rng.choice(items)}")
        else:
            rows.append(f"earn {rng.randint(1, 1000 if big else 9)}")
    elif x < 0.27:
        rows.append("lap")
    elif x < 0.29:
        rows.append("fresh")
    elif x < 0.36:
        rows.append(f"use {rng.choice(['hero', 'race'])}")
    elif x < 0.6:
        rows.append(f"save {s}")
    elif x < 0.72:
        rows.append(f"load {s}")
    elif x < 0.72 + lock:
        rows.append(f"lock {s}")
    elif x < 0.72 + lock + 0.04:
        rows.append(f"unlock {s}")
    else:
        rows.append(rng.choice(["hero", "race", "slots"]))
rows += ["hero", "race", "slots"]
print(q, limit)
print("\n".join(rows))
