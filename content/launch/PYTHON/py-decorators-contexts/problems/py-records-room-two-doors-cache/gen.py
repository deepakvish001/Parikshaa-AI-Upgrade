import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, q, kind = A[1], A[2], A[3]
np = 2 * size + 3 if kind in ("big", "churn") else max(2, size + 1) if kind == "tight" else 1 if kind == "one" else rng.randint(2, 5)
names = ["p%d" % i for i in range(np)]
print(size, q)
for i in range(q):
    r = rng.random()
    if kind == "churn":
        r = 0.5
    if r < (0.25 if kind == "stale" else 0.1):
        print("edit", rng.choice(names))
    elif r < (0.3 if kind == "look" else 0.14 if kind == "big" else 0.3):
        print("info", rng.choice(["front", "back"]))
    else:
        outsider = {"thief": 0.6, "staff": 0.0}.get(kind, 0.3)
        role = rng.choice(["guard", "visitor"]) if rng.random() < outsider else rng.choice(["doctor", "nurse"])
        door = "back" if kind == "thief" else rng.choice(["front", "back"])
        name = names[i % np] if kind == "churn" else names[min(rng.randrange(np), rng.randrange(np))]
        print(door, role, name)
