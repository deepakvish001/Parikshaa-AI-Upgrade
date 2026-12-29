import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
tables = ["t1", "t2", "t3", "t4"] if kind != "large" else [f"t{i}" for i in range(1, 9)]
top = {"mix": 5, "busy": 3, "large": 30, "staff": 4}[kind]
rows = []
if kind == "staff":
    rows += ["open 1", "board"]
while len(rows) < q - 3:
    x = rng.random()
    if x < (0.002 if kind == "large" else 0.03):
        rows.append(f"open {rng.randint(1, 5 if kind != 'busy' else 2)}")
    elif x < 0.07:
        rows.append("board")
    elif x < (0.2 if kind == "staff" else 0.11):
        rows.append(f"staff {rng.randint(1, top)}")
    elif x < 0.46:
        rows.append(f"order {rng.choice(tables)} {rng.randint(1, top)}")
    elif x < 0.72:
        rows.append(f"pass {rng.randint(1, top + 3 if kind != 'large' else 30)}")
    elif x < 0.8:
        rows.append(f"waiting {rng.choice(tables)}")
    elif x < 0.9:
        rows.append("cooking")
    elif kind != "large" or x < 0.92:
        rows.append(rng.choice(["served", "served", "heard"]))
rows += ["served", "heard", "cooking"]
print(q)
print("\n".join(rows))
