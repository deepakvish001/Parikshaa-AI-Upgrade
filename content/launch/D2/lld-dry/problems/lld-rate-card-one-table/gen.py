import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
if kind == "large":
    stops, fees = list(range(250, 100001, 250)), list(range(10, 10001, 10))
else:
    stops, fees = [100, 250, 500, 750, 1000, 2000, 3000], [30, 40, 70, 120]
rows, near = [], [500, 1000, 2000]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.07:
        rows.append("card " + rng.choice(["main", "air", "sea"]))
    elif x < (0.45 if kind == "large" else 0.35):
        near.append(rng.choice(stops))
        rows.append(f"set {near[-1]} {rng.choice(fees)}")
    elif x < (0.65 if kind == "drops" else 0.5):
        rows.append(f"drop {rng.choice(near) if rng.random() < 0.8 else rng.choice(stops)}")
    elif x < 0.7:
        rows.append("table" if kind != "large" or rng.random() < 0.15 else f"heaviest {rng.choice(fees)}")
    elif x < 0.85:
        rows.append(f"fee {min(100000, max(1, rng.choice(near) + rng.choice([-1, 0, 1, 60])))}")
    else:
        rows.append(f"heaviest {max(1, rng.choice(fees) + rng.choice([-1, 0, 0, 5])) if kind != 'large' else rng.choice(fees)}")
rows.append("table")
print(q)
print("\n".join(rows))
