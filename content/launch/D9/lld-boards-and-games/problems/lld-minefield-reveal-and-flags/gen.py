import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
board = {}


def fresh():
    r = rng.randint(12, 16) if kind == "large" else rng.randint(1, 6)
    c = rng.randint(12, 16) if kind == "large" else rng.randint(2, 6)
    rule = "jumps" if kind == "own" else rng.choice(["all", "all", "sides", "jumps"])
    k = rng.randint(0, max(1, r * c // (12 if kind == "large" else 5)))
    spots = rng.sample([(i, j) for i in range(r) for j in range(c)], min(k, r * c - 1))
    rows.append(" ".join(["new", str(r), str(c), rule, str(len(spots))] + [f"{i} {j}" for i, j in spots]))
    board.update(r=r, c=c, rule=rule, mines=spots)
    for name in rng.sample(["asha", "dev", "tara"], rng.randint(0, 2)):
        rows.append(f"watch {name}")


def close(cell, other):
    down, right = abs(cell[0] - other[0]), abs(cell[1] - other[1])
    return {"all": max(down, right) == 1, "sides": down + right == 1, "jumps": down * right == 2}[board["rule"]]


fresh()
while len(rows) < q:
    x = rng.random()
    r, c, mines = board["r"], board["c"], board["mines"]
    cell = (rng.randint(0, r - 1), rng.randint(0, c - 1))
    if cell in mines and rng.random() < 0.85:
        cell = (rng.randint(0, r - 1), rng.randint(0, c - 1))
    if x < (0.01 if kind == "large" else 0.07):
        fresh()
    elif x < 0.09:
        rows.append(f"{rng.choice(['reveal', 'flag', 'around'])} {r} {rng.randint(0, 20)}")
    elif x < 0.35:
        rows.append(f"reveal {cell[0]} {cell[1]}")
    elif x < 0.55:
        spot = rng.choice(mines) if mines and rng.random() < 0.6 else cell
        rows.append(f"flag {spot[0]} {spot[1]}")
    elif x < 0.75:
        if cell not in mines:
            rows.append(f"reveal {cell[0]} {cell[1]}")
        for m in mines:
            if close(cell, m) and rng.random() < 0.85:
                rows.append(f"flag {m[0]} {m[1]}")
        rows.append(f"around {cell[0]} {cell[1]}")
    elif x < 0.8:
        rows.append(f"around {cell[0]} {cell[1]}")
    else:
        rows.append(rng.choice(["show", "show", "state", "left"]))
rows = rows[:q - 1] + ["left"]
print(q)
print("\n".join(rows))
