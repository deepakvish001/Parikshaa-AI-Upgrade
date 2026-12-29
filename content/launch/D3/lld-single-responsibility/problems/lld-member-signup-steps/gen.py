import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
desks = ["gate", "web"]
parts = ["mail", "gift", "card"]
rows = []
for d in desks:
    if rng.random() < 0.8:
        rows.append(f"rule {d} name {rng.randint(2, 4)}")
    if rng.random() < 0.8:
        rows.append(f"rule {d} age {rng.randint(5, 18)} {rng.randint(50, 90)}")
    if rng.random() < 0.5:
        rows.append(f"rule {d} plan {rng.choice(['day', 'month', 'year'])}")
    for p in rng.sample(parts, rng.randint(1, 3)):
        rows.append(f"step {d} {p}")
rows = rows[:max(0, q - 2)]
pool = max(4, q // (3 if kind == "large" else 6))
while len(rows) < q - 1:
    x = rng.random()
    d = rng.choice(desks)
    if x < 0.55:
        name = rng.choice(["asha", "ravi", "bo", "li", "meena"]) + (str(rng.randint(1, pool)) if rng.random() < 0.7 else "")
        age = rng.randint(1, 120) if rng.random() < 0.3 else rng.randint(18, 50)
        rows.append(f"join {d} {name} {age} {rng.choice(['day', 'month', 'year'])}")
    elif x < 0.68:
        rows.append(f"break {rng.choice(parts + ['audit'] if kind != 'steps' else parts)}")
    elif x < 0.82:
        rows.append(f"mend {rng.choice(parts + ['audit'])}")
    elif x < 0.95:
        rows.append(f"retry {d}")
    else:
        rows.append("members")
rows.append("members")
print(q)
print("\n".join(rows))
