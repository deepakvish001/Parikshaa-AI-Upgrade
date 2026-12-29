import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
items = ["tea", "samosa", "poha", "lassi"]
if kind == "large":
    items = [f"item-{i}" for i in range(300)]
rows, kept = [], False
stop = 0.02 if kind == "large" else 0.12
while len(rows) < q - 3:
    x = rng.random()
    i = rng.choice(items)
    r = rng.randint(1, 10000 if kind == "large" else 30)
    if x < (0.03 if kind == "bare" else 0.2):
        rows.append(f"disk {i} {r}")
    elif x < (0.06 if kind == "bare" else 0.33):
        rows.append(f"change {i} {r}")
    elif x < 0.33 + stop:
        rows.append("reset")
    elif x < 0.55:
        rows.append("made")
    elif x < 0.65:
        rows.append("reads")
    elif x < 0.72:
        rows.append("keep")
        kept = True
    elif x < 0.86 and kept:
        rows.append(f"kept {i}" if rng.random() < 0.75 else "same")
    else:
        rows.append(f"ask {i}")
rows += ["made", f"ask {rng.choice(items)}", "reads"]
print(q)
print("\n".join(rows))
