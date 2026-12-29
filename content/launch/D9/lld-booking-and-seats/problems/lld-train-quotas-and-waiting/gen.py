import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
big = kind == "large"
names = ["general", "ladies", "senior", "tourist"]
rules = ["all", "women", "from 60", "from 18"]
for name, rule in zip(names, rules):
    if kind == "two" and name in ("senior", "tourist"):
        continue
    rows.append(f"quota {name} {rng.randint(10, 20) if big else rng.randint(1, 3)} {rng.randint(20, 50) if big else rng.randint(1, 6)} {rule}")
names = names[: len(rows)] * 6 + ["sleeper"]
chart_at = q + 5 if kind == "nochart" else rng.randint(q // 2, q * 2 // 3)
asked = 0
while len(rows) < q - 2:
    if len(rows) == chart_at:
        rows.append("chart")
        continue
    x = rng.random()
    late = len(rows) > chart_at
    if x < (0.02 if late else 0.45):
        name = rng.choice(names)
        age = rng.randint(55, 80) if name == "senior" and rng.random() < 0.9 else rng.randint(1, 90)
        rows.append(f"book {name} {age} {'w' if name == 'ladies' and rng.random() < 0.9 else rng.choice('wm')}")
        asked = min(990, asked + 1)
    elif x < 0.7:
        rows.append(f"cancel {rng.randint(max(1, asked // 5), asked + 1)}")
    elif x < 0.93:
        rows.append(f"status {rng.randint(max(1, asked // 4), asked + 1)}")
    elif x < 0.94:
        rows.append(f"quota {rng.choice(names[:2])} 2 2 all")
    elif x < 0.95 and late:
        rows.append("chart")
    else:
        rows.append("seats")
rows = rows[: q - 2] + ["chart", "seats"]
print(len(rows))
print("\n".join(rows))
