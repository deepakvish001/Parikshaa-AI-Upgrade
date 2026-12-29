import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = [f"p{i}" for i in range(40 if kind == "many" else 6)]
made, rows = [], []
while len(rows) < q:
    x = rng.random()
    if not made or x < (0.25 if len(made) < len(names) else 0.05):
        name = rng.choice(names)
        rows.append(f"{rng.choice(['greeter', 'counter', 'door', 'mirror'])} {name}")
        if name not in made:
            made.append(name)
    elif x < 0.4:
        rows.append(f"hooks {rng.choice(made)}")
    elif x < 0.55:
        rows.append("start")
    elif x < (0.7 if kind != "long" else 0.6):
        rows.append("stop")
    else:
        rows.append(f"save f{rng.randint(1, 30)}")
print(q)
print("\n".join(rows))
