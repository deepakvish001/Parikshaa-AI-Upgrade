import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = [f"r{i}" for i in range(60)] if kind == "large" else ["ring", "river", "old-town", "metro", "bypass", "hill"]
top = 10000 if kind == "large" else 9
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.3 or len(rows) < 3:
        rows.append(f"add {rng.choice(pool)} {rng.randint(1, top)} {rng.randint(1, top)} {rng.randint(0, 4)}")
    elif x < 0.42:
        rows.append(f"close {rng.choice(pool)}")
    elif x < 0.65:
        k = rng.choice(["within", "within", "fastest"] if kind == "own" else ["fastest", "cheapest", "fewest", "within"])
        rows.append(f"within {rng.randint(1, top)}" if k == "within" else k)
    else:
        rows.append("best")
rows.append("best")
print(q)
print("\n".join(rows))
