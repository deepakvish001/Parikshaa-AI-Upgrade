import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["town", "coast", "valley", "north", "island", "desert"]
rows = []
def weight():
    if kind == "edge":
        return rng.choice([500, 501, 1000, 1001, 4999, 5000, 5001, 1500])
    return rng.choice([rng.randint(1, 3000), rng.choice([500, 1000, 5000]), rng.randint(1, 100000 if kind == "large" else 8000)])
while len(rows) < q - 1:
    x = rng.random()
    top = 1000 if kind == "large" else 60
    if x < 0.04:
        rows.append("new")
    elif x < 0.32:
        k = rng.choice(["city", "state", "hill"] if kind != "hill" else ["hill", "hill", "state"])
        tail = f" {rng.randint(1, top // 2)}" if k == "state" else ""
        rows.append(f"{k} {rng.choice(names)} {rng.randint(1, top)}{tail}")
    elif x < 0.42:
        rows.append(f"rain {rng.choice([0, rng.randint(1, top)])}")
    elif x < 0.72:
        rows.append(f"charge {rng.choice(names)} {weight()}")
    else:
        rows.append(f"cheapest {weight()}")
rows.append(f"cheapest {weight()}")
print(q)
print("\n".join(rows))
