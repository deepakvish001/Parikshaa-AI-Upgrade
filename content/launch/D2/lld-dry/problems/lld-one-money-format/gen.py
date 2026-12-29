import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 1000000 if kind == "large" else 700
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.12:
        rows.append("use " + rng.choice(["rupee", "whole"]))
    elif x < 0.3:
        rows.append(f"shelf {rng.choice([rng.randint(1, top), 100 * rng.randint(1, 7), rng.randint(1, 9)])}")
    elif x < 0.45:
        rows.append(f"pack {rng.randint(1, top)} {rng.randint(1, 1000 if kind == 'large' else 12)}")
    elif x < 0.72:
        pieces = rng.choice([2, 3, 4, 6, 8, 7]) if kind != "large" else rng.randint(1, 1000)
        rows.append(f"each {rng.randint(1, top)} {pieces}")
    else:
        percent = rng.choice([0, 5, 10, 25, 50, 50, 99, 100]) if kind == "half" else rng.randint(0, 100)
        rows.append(f"sale {rng.randint(1, top)} {percent}")
rows.append(f"sale {rng.randint(1, top)} 50")
print(q)
print("\n".join(rows))
