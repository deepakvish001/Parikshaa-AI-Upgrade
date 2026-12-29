import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 1000 if kind == "large" else 6
rows = []
if kind != "notool":
    rows.append("use " + rng.choice(["rectangle", "square", "stamp"]))
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.1:
        rows.append("open " + rng.choice(["main", "roof", "door"]))
    elif x < 0.28:
        rows.append("use " + (rng.choice(["rectangle", "square", "stamp"]) if kind != "stamp" else "stamp"))
    elif x < 0.85 or (kind == "large" and rng.random() < 0.9):
        rows.append("drag " + " ".join(str(rng.randint(0, top)) for _ in range(4)))
    else:
        rows.append(rng.choice(["labels", "area"]))
rows += ["labels", "area"]
print(q)
print("\n".join(rows))
