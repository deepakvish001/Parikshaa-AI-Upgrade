import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
ids = ["g1", "g2", "r1", "r2", "k1", "k2"] if kind != "large" else [f"p{i}" for i in range(40)]
kinds = ["guard", "rider", "king"] if kind != "large" else [f"kind{i}" for i in range(12)]
colours = ["red", "blue"] if kind != "colours" else ["red", "blue", "gold", "grey"]
top = 64 if kind == "large" else 9
rows = []
while len(rows) < q - 1:
    x = rng.random()
    i = rng.choice(ids)
    if x < 0.27:
        rows.append(f"place {i} {rng.choice(kinds)} {rng.choice(colours)} {rng.randint(1, top)}")
    elif x < 0.5:
        rows.append(f"move {i} {rng.randint(1, top)}")
    elif x < (0.72 if kind == "promote" else 0.6):
        rows.append(f"promote {i} {rng.choice(kinds)}")
    elif x < 0.8:
        rows.append(f"show {i}")
    elif x < 0.9:
        rows.append(f"same {i} {rng.choice(ids)}")
    elif x < 0.94:
        rows.append(f"at {rng.randint(1, top)}")
    elif x < 0.97:
        rows.append(f"board {rng.choice(['main', 'side'])}")
    else:
        rows.append("painted")
rows.append("painted")
print(q)
print("\n".join(rows))
