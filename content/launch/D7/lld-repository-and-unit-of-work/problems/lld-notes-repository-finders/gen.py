import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
size = 40 if kind == "large" else 5
ids = [f"n{i}" for i in range(1, size + 1)]
people = ["asha", "ravi", "zoya"]
topics = ["mess", "water", "wifi"]
top = 100 if kind == "large" else 4
rows = []
while len(rows) < q - 1:
    x = rng.random()
    s = rng.randint(0, top)
    if x < 0.25:
        rows.append(f"save {rng.choice(ids)} {rng.choice(people)} {rng.choice(topics)} {s}")
    elif x < 0.5:
        k = rng.choice(["touch", "peek", "star", "wipe"] if kind != "star" else ["star"])
        rows.append(f"touch {s}" if k == "touch" else f"wipe {rng.choice(people)}" if k == "wipe" else f"{k} {rng.choice(ids)} {s}")
    elif x < 0.56:
        rows.append(f"remove {rng.choice(ids)}")
    else:
        k = rng.choice(["get", "by", "about", "top", "top"])
        rows.append(k + " " + str({"get": rng.choice(ids), "by": rng.choice(people), "about": rng.choice(topics), "top": s}[k]))
rows.append("top 0")
print(q)
print("\n".join(rows))
