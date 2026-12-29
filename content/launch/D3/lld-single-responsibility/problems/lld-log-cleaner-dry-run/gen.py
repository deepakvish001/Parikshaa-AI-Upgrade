import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
rows = []
made = []
def rule():
    return f"rule {rng.randint(0, 700 if big else 6)} {rng.randint(0, 12 if big else 3)}"
rows.append(rule())
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.45:
        name = rng.choice(["app", "web", "db", "x"]) + str(len(made) + 1 if rng.random() < 0.5 else 1000 - len(made))
        made.append(name)
        rows.append(f"file {name} {rng.randint(1, 100000 if big else 50)} {rng.randint(0, 1000 if big else 9)}")
    elif x < 0.53:
        rows.append(f"lock {rng.choice(made)}" if made else "lock x5")
    elif x < 0.58:
        rows.append(rule())
    elif x < (0.63 if big else 0.7):
        rows.append("clean")
    else:
        rows.append(rng.choice(["dry", "choose", "files"]))
rows.append("clean")
print(q)
print("\n".join(rows))
