import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
names = ["asha", "ravi", "mina", "omar"][: 2 if kind == "two" else 4]
made, rows, now = [], [], 0
kinds = {"fixed": ["fixed"], "sliding": ["sliding"], "bucket": ["bucket"], "own": ["pause", "bucket"]}.get(kind, ["fixed", "sliding", "bucket", "pause"])
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08 or not made:
        k = rng.choice(kinds)
        name = f"r{rng.randint(1, 4)}"
        a, b = rng.randint(1, 60 if big else 3), rng.randint(2, 900 if big else 12)
        rows.append(f"pause {name} {b}" if k == "pause" else f"{k} {name} {a} {b}")
        made.append(name)
    elif x < 0.16:
        rows.append(f"set {rng.choice(names)} {rng.choice(made)}")
    elif x < 0.19:
        rows.append(f"clear {rng.choice(names)}")
    elif x < (0.3 if kind == "two" else 0.22):
        rows.append(f"use {rng.choice('ab')}")
    elif x < 0.28 or (kind == "two" and x < 0.36):
        rows.append(f"denied {rng.choice(names)}")
    else:
        now += rng.choice([0, 0, 1, 1, 2, 3, 5]) * (rng.randint(1, 20) if big else 1)
        rows.append(f"ask {rng.choice(names)} {now}")
rows.append(f"denied {rng.choice(names)}")
print(q)
print("\n".join(rows))
