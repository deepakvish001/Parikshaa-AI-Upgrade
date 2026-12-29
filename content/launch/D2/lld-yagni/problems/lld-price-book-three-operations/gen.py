import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["tea", "milk", "soap", "rice"] if kind != "many" else [f"item-{i}" for i in range(60)]
top = 100000 if kind == "many" else 3
rows = []
while len(rows) < q - 1:
    x = rng.random()
    name = rng.choice(pool)
    if x < 0.42:
        rows.append(f"set {name} {rng.randint(1, top)}")
        if kind == "same" and rng.random() < 0.5:
            rows.append(rows[-1])
    elif x < 0.57:
        rows.append(f"get {name}")
    elif x < 0.77:
        rows.append(f"remove {name}")
    elif x < 0.87:
        rows.append("shop " + rng.choice("ab"))
    else:
        rows.append("log")
rows = rows[: q - 1] + ["log"]
print(q)
print("\n".join(rows))
