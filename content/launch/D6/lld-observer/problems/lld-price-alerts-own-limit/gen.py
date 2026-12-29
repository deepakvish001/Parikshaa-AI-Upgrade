import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "bittu", "chinu", "dev", "echo-1", "echo-2"]
items = ["rice", "phone", "lamp"][: 2 if kind == "two" else 3]
top = 100000 if kind == "large" else 12
rows = []
for n in names:
    rows.append("echo " + n if n.startswith("echo") else f"limit {n} {rng.randint(top // 3, top * 2 // 3)}")
for n in names[:4]:
    for i in items:
        if rng.random() < 0.7:
            rows.append(f"watch {n} {i}")
while len(rows) < q:
    x = rng.random()
    if x < 0.12:
        rows.append(f"watch {rng.choice(names)} {rng.choice(items)}")
    elif x < 0.22:
        rows.append(f"unwatch {rng.choice(names)} {rng.choice(items)}")
    else:
        rows.append(f"set {rng.choice(items)} {rng.randint(1, top)}")
rows = rows[:q]
print(q)
print("\n".join(rows))
