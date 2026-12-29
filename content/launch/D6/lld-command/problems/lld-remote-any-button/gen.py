import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
lamps = ["hall", "porch", "desk", "stairs"]
while len(rows) < q - 1:
    x = rng.random()
    r = rng.choice("ab")
    b = rng.choice([1, 2, 2, 3, 5, 0, 6] if kind == "edge" else [1, 1, 2, 2, 3, 4])
    if x < 0.15:
        rows.append("diary")
    elif x < 0.6:
        rows.append(f"press {r} {b}")
    elif x < (0.95 if kind == "own" else 0.7):
        rows.append(f"louder {r} {b} {rng.randint(1, 20)}")
    else:
        rows.append(f"{rng.choice(['on', 'off'])} {r} {b} {rng.choice(lamps)}")
rows.append("diary")
print(q)
print("\n".join(rows))
