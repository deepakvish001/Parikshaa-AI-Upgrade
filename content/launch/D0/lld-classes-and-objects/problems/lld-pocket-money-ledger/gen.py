import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
owners = ["asha", "ravi", "meena"][:1 if kind == "one" else 3]
notes = ["gift", "chores", "sweets", "kite", "bus"]
ids = [f"b{i + 1}" for i in range(4)]
top = 10000 if kind == "large" else 60
rows = [f"open {i} {rng.choice(owners)}" for i in ids]
while len(rows) < q:
    x = rng.random()
    i = rng.choice(ids)
    if x < 0.24:
        rows.append(f"earn {i} {rng.randint(1, top)} {rng.choice(notes)}")
    elif x < 0.4:
        rows.append(f"spend {i} {rng.randint(1, top)} {rng.choice(notes)}")
    elif x < 0.62:
        rows.append(f"send {i} {rng.choice(ids)} {rng.randint(1, max(1, top // 2))}")
    elif x < 0.7:
        rows.append(f"balance {i}")
    elif x < (0.8 if q <= 400 else 0.74):
        rows.append(f"history {i}")
    elif x < 0.88:
        rows.append(f"label {i} {rng.choice(['red', 'blue', 'green'])}")
    else:
        rows.append(f"read {i}")
rows[-1] = f"history {ids[0]}"
print(q)
print("\n".join(rows))
