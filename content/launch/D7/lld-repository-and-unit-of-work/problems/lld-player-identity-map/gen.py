import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
size = 60 if kind == "large" else 5
ids = [f"p{i}" for i in range(1, size + 1)]
teams = ["reds", "blues"] if kind != "large" else ["reds", "blues", "greens", "golds"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    id = rng.choice(ids)
    if x < 0.2:
        rows.append(f"put {id} {rng.choice(teams)} {rng.randint(0, 1000 if kind == 'large' else 9)}")
    elif x < 0.42:
        rows.append(f"add {id} {rng.randint(0, 20)}")
    elif x < 0.55:
        rows.append(f"show {id}")
    elif x < 0.7:
        rows.append(f"team {rng.choice(teams)}")
    elif x < 0.8:
        rows.append(f"same {id}")
    elif x < 0.84:
        rows.append("forget")
    elif x < 0.92:
        rows.append("reads")
    else:
        rows.append(f"use {rng.randint(1, 2)}" if kind != "one" else "reads")
rows.append("reads")
print(q)
print("\n".join(rows))
