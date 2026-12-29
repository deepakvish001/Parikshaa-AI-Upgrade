import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
lifts = []
now = 0


def new():
    global now
    top = rng.randint(20, 60) if kind == "large" else rng.randint(1, 9)
    rows.append(f"new {top} {rng.randint(0, top)}")
    lifts.append([top, 0])
    now = len(lifts) - 1


def spot():
    top = lifts[now][0]
    return rng.randint(0, top + 1 if rng.random() < 0.15 else top)


new()
if kind == "two":
    new()
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.12 if kind == "two" else 0.03):
        if len(lifts) < 3 or rng.random() < 0.1:
            new()
        else:
            now = rng.randrange(len(lifts))
            rows.append(f"use {now + 1}")
    elif x < 0.18:
        if lifts[now][1] < 4:
            lifts[now][1] += 1
            if rng.random() < (0.8 if kind == "robot" else 0.3):
                a = spot()
                rows.append(f"robot {a} {a if rng.random() < 0.3 else spot()}")
            else:
                rows.append("board " + rng.choice(["hall", "cabin", "office", "guard"]))
    elif x < 0.42:
        rows.append(f"call {spot()} {rng.choice(['up', 'down'])}")
    elif x < 0.52:
        rows.append(f"press {spot()}")
    elif x < 0.82:
        rows.append("step")
    elif x < 0.9:
        rows.append(f"go {rng.randint(1, 60 if kind == 'large' else 4)}")
    else:
        rows.append(rng.choice(["where", "waiting"]))
rows.append("where")
print(q)
print("\n".join(rows))
