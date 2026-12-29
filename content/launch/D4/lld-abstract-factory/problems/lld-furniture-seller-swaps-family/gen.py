import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, wanted, closed = [], 0, 0
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.36 and wanted < 40:
        rows.append("want " + rng.choice(["chair", "table", "sofa", "chair", "table", "bed"]))
        wanted += 1
    elif x < 0.6:
        k = rng.choice(["wood", "steel", "own", "own"] if kind != "own" else ["own", "own", "own", "steel"])
        if k == "own":
            rows.append(f"own {rng.choice(['cane', 'iron', 'teak'])} {rng.randint(1, 10000)} {rng.choice(['none', 'none', 'sofa', 'table', 'chair'])}")
        else:
            rows.append(f"{k} {rng.randint(0, 100)}")
    elif x < 0.67 or wanted >= 40:
        rows.append("close")
        wanted = 0
        closed += 1
    elif x < 0.76:
        rows.append(f"closed {rng.randint(1, min(closed, 12) + 1)}")
    else:
        rows.append(rng.choice(["order", "order", "total"]))
rows.append("order")
print(q)
print("\n".join(rows))
