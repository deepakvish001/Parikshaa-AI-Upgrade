import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
rows = []
while len(rows) < q - 1:
    x = rng.random()
    c = rng.randint(1, 2)
    if x < 0.4:
        k = rng.choice(["half", "half", "flat"] if kind == "own" else ["none", "flat", "percent", "half"])
        if k == "none":
            rows.append(f"none {c}")
        elif k == "percent":
            rows.append(f"percent {c} {rng.randint(1, 100)}")
        else:
            rows.append(f"{k} {c} {rng.randint(1, 100000 if big else 120)}")
    elif x < 0.8:
        rows.append(f"bill {c} {rng.randint(1, 100000 if big else 300)}")
    else:
        rows.append(f"earned {c}")
rows.append(f"earned {rng.randint(1, 2)}")
print(q)
print("\n".join(rows))
