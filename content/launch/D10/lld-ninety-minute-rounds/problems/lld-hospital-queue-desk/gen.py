import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
depts = ["eye", "bone", "child"]
people = [f"p{i}" for i in range(1, (60 if kind == "large" else 9))]
rows = ["dept eye", "dept bone"]
two = kind == "two"
if two:
    rows += ["hospital 2", "dept eye", "dept bone"]
while len(rows) < q - 2:
    x = rng.random()
    d, p = rng.choice(depts + ["eye", "bone"]), rng.choice(people)
    if x < 0.03:
        rows.append(f"dept {rng.choice(depts + ['skin'])}")
    elif x < 0.38:
        rows.append(f"arrive {d} {p}")
    elif x < 0.54:
        rows.append(f"emergency {p}")
    elif x < 0.66:
        rows.append(f"move {p} {d}")
    elif x < 0.7:
        rows.append(f"leave {p}")
    elif x < 0.8:
        rows.append(f"next {d}")
    elif x < 0.94:
        rows.append(f"waiting {d}")
    elif x < 0.97 or not two:
        rows.append("board")
    else:
        rows.append(f"hospital {rng.randint(1, 2)}")
rows += ["waiting eye", "board"]
print(len(rows))
print("\n".join(rows))
