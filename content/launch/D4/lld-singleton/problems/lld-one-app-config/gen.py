import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
desks = ["office", "gate", "lab", "store", "canteen"]
keys = ["theme", "lang", "size", "sound"] if kind != "large" else [f"key-{i}" for i in range(400)]
values = ["dark", "light", "hindi", "on", "off", "7"]
rows = []
while len(rows) < q - 2:
    x = rng.random()
    d = rng.choice(desks)
    if x < (0.6 if kind == "large" else 0.35):
        rows.append(f"set {d} {rng.choice(keys)} {rng.choice(values)}")
    elif x < 0.75:
        rows.append(f"get {d} {rng.choice(keys)}")
    elif x < 0.88 and kind != "quiet":
        rows.append(f"same {d} {rng.choice(desks)}")
    else:
        rows.append(f"count {d}")
rows.append(f"get {rng.choice(desks)} {rng.choice(keys)}")
rows.append(f"count {rng.choice(desks)}" if kind == "quiet" else "same office gate")
print(q)
print("\n".join(rows))
