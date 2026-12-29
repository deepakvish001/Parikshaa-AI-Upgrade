import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rooms = ["hall"] if kind == "single" else ["hall", "study", "kitchen", "room-2"]
rows = ["new " + r for r in rooms][: max(1, q - 1)]
have = [r.split()[1] for r in rows]
weights = {"mix": [6, 4, 1], "single": [5, 5, 1], "fast": [9, 2, 1], "slow": [4, 9, 1]}[kind]
while len(rows) < q - 1:
    x = rng.random()
    r = rng.choice(have)
    if x < 0.02:
        rows.append("new " + r)
    elif x < 0.72:
        rows.append(rng.choices(["next", "previous", "off"], weights)[0] + " " + r)
    elif x < 0.88:
        rows.append("speed " + r)
    else:
        rows.append("count " + rng.choice(["OFF", "LOW", "MEDIUM", "HIGH"]))
rows.append("speed " + rng.choice(have))
print(q)
print("\n".join(rows))
