import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
cars = ["red", "blue"] if kind != "many" else ["red", "blue", "van", "taxi"]
big = 1000 if kind == "large" else 9
def engine():
    k = rng.choice(["petrol", "battery"] if kind != "battery" else ["battery", "battery", "petrol"])
    return f"{k} {rng.randint(1, big if k == 'petrol' else big * 2 if big < 1000 else 1000)}"
rows = [f"car {c} {engine()} {rng.randint(1, 8 if big > 9 else 3)}" for c in cars]
while len(rows) < q - 1:
    x = rng.random()
    c = rng.choice(cars)
    if x < 0.02:
        rows.append(f"car {c} {engine()} {rng.randint(1, 5)}")
    elif x < 0.17:
        rows.append(f"start {c}")
    elif x < 0.23:
        rows.append(f"stop {c}")
    elif x < 0.42:
        rows.append(f"up {c}")
    elif x < 0.52:
        rows.append(f"down {c}")
    elif x < 0.72:
        rows.append(f"drive {c} {rng.randint(1, big)}")
    elif x < 0.78:
        rows.append(f"swap {c} {engine()}")
    elif x < 0.92:
        rows.append(f"state {c}")
    else:
        rows.append(f"calls {c}")
rows.append(f"state {cars[0]}")
print(q)
print("\n".join(rows))
