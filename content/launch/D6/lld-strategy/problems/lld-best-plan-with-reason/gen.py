import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
pool = [f"plan{i}" for i in range(40)] if big else ["basic", "family", "night", "student", "gold", "talk"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.35 or len(rows) < 3:
        k = rng.choice(["use", "pack", "trial", "trial"] if kind == "own" else ["use", "pack", "pack", "trial"])
        name = rng.choice(pool)
        if k == "use":
            rows.append(f"use {name} {rng.randint(0, 100 if big else 3)} {rng.randint(0, 100 if big else 3)}")
        elif k == "pack":
            rows.append(f"pack {name} {rng.randint(0, 100000 if big else 12)} {rng.randint(0, 1000 if big else 9)} {rng.randint(0, 1000 if big else 9)}")
        else:
            rows.append(f"trial {name} {rng.randint(0, 100000 if big else 12)}")
    elif x < 0.5:
        rows.append(f"remove {rng.choice(pool)}")
    else:
        rows.append(f"advise {rng.randint(0, 1000 if big else 9)} {rng.randint(0, 1000 if big else 9)}")
rows.append(f"advise {rng.randint(0, 9)} {rng.randint(0, 9)}")
print(q)
print("\n".join(rows))
