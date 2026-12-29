import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
keys = ["rate", "seats", "fan-1", "tax", "open_at"]
rows = []
while len(rows) < q:
    key = rng.choice(keys)
    crowd = {"calm": 0.1, "mix": 0.3, "race": 0.7}[kind]
    if rng.random() < crowd:
        rows.append(f"race {key} {rng.randint(2, 8)}" if rng.random() < 0.6 else f"peek {key} {rng.randint(0, 50)}")
    else:
        op = rng.choice(["set", "set", "get", "get", "hold", "held", "held", "spoil"])
        rows.append("hold" if op == "hold" else f"{op} {key} {rng.randint(0, 100)}" if op == "set" else f"{op} {key}")
rows[-1] = "held rate"
print(q)
print("\n".join(rows))
