import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = [a + b for a in ["fire", "ice", "wind", "rock", "sun"] for b in ["", "a", "b", "c"]]
count = {"few": 3, "large": 20, "full": 20}.get(kind, 6)
top = 1000 if kind == "large" else 30
made, rows = [], []
while len(rows) < q - 2:
    r = rng.random()
    if len(made) < count and (len(made) < 2 or r < 0.25):
        x = pool[len(made)]
        made.append(x)
        k = rng.choice(["strong", "rage", "cap"] if kind != "large" else ["strong", "rage", "rage"])
        if k == "rage":
            rows.append(f"rage {x}")
        elif k == "strong":
            rows.append(f"strong {x} {rng.randint(1, top)}")
        else:
            rows.append(f"cap {x} {rng.randint(1, 1000 if rng.random() < 0.5 else 60)}")
    elif r < 0.5:
        rows.append(f"gain {rng.choice('ab')} {rng.choice(made)}")
    elif r < (0.58 if kind == "full" else 0.66):
        rows.append(f"lose {rng.choice('ab')} {rng.choice(made)}")
    elif r < 0.72:
        most = 1000 if kind == "large" else 5
        rows.append(f"train {rng.choice('ab')} {rng.randint(0, most)} {rng.randint(0, most)}")
    elif r < 0.82:
        rows.append(f"at {rng.choice(made)}")
    else:
        rows.append(f"{rng.choice(['power', 'power', 'shield'])} {rng.choice('ab')}")
rows += ["power a", "power b"]
print(len(rows))
print("\n".join(rows))
