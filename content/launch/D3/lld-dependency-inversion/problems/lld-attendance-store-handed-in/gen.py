import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["gate", "office", "bus", "hostel"]
days = 3 if kind != "wide" else 31
rolls = 6 if kind != "wide" else 200
known = [names[0], names[1]]
rows = ["open gate " + rng.choice(["memory", "book"])]
rows.append("share office gate" if kind == "share" else "open office " + rng.choice(["memory", "book"]))
while len(rows) < q:
    x = rng.random()
    app = rng.choice(known)
    day, roll = rng.randint(1, days), rng.randint(1, rolls)
    if x < (0.01 if kind == "wide" else 0.05):
        name = rng.choice(names)
        if rng.random() < 0.5:
            rows.append(f"share {name} {app}")
        else:
            rows.append(f"open {name} {rng.choice(['memory', 'book'])}")
        if name not in known:
            known.append(name)
    elif x < 0.5:
        rows.append(f"mark {app} {day} {roll}")
    elif x < 0.7:
        rows.append(f"put {app} {day} {roll}")
    elif x < 0.85 or len(rows) == q - 1:
        rows.append(f"present {app} {day}")
    else:
        rows.append(f"absent {app} {day} {rng.randint(1, rolls)}")
print(q)
print("\n".join(rows))
