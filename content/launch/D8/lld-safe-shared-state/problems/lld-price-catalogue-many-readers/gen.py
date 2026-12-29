import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["soap", "rice", "dal", "atta", "tea-2", "oil", "ghee"]
if kind == "large":
    names += [f"item_{i}" for i in range(10, 23)]
rows = []
while len(rows) < q:
    n, p = rng.choice(names), rng.choice([rng.randint(1, 60), rng.randint(1, 60), rng.randint(900, 1000)])
    crowd = {"calm": 0.1, "mix": 0.35, "race": 0.7, "large": 0.3}[kind]
    if len(rows) < 3:
        rows.append(f"put {n} {p}")
    elif rng.random() < crowd:
        op = rng.choice(["together", "mid", "clash", "hold"])
        rows.append({"together": f"together {rng.randint(2, 8)}", "mid": f"mid {rng.randint(1, 30)}"}.get(op, f"{op} {n} {rng.randint(1, 60)}"))
    else:
        op = rng.choice(["put", "price", "or", "or", "under", "up", "up", "snap", "old", "old", "wipe", "break"])
        rows.append({"put": f"put {n} {rng.randint(1, 60)}", "price": f"price {n}", "or": f"or {n} {p}", "under": f"under {p}", "up": f"up {rng.randint(1, 40)}"}.get(op, op))
rows[-1] = "under 1000"
print(q)
print("\n".join(rows))
