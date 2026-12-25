import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "john", "kiran", "zoya"]
lines = []
if kind == "fill":
    i = 0
    while len(lines) < q:
        t = 10000 + i // 1920
        lines.append("book %d S%d %d %s" % (t, i // 80 % 24 + 1, i % 80 + 1, rng.choice(names)))
        i += 1
    for k in range(1, 6):
        lines[-k] = "show %d" % (10000 + k % 3)
elif kind == "churn":
    while len(lines) < q:
        t, c, s = rng.choice([11111, 22222]), rng.randint(1, 3), rng.randint(1, 2)
        lines.append("book %d S%d %d %s" % (t, c, s, rng.choice(names)))
        lines.append("cancel %d S%d %d" % (t, c, s))
        lines.append("show %d" % t)
    lines = lines[:q]
else:
    trains = [12001 + i for i in range(3 if q <= 100 else 200)]
    coaches = [1, 2, 10] if q <= 100 else list(range(1, 25))
    top = 3 if q <= 100 else 80
    used = []
    for _ in range(q):
        r = rng.random()
        if r < 0.5 or not used:
            key = (rng.choice(trains), rng.choice(coaches), rng.randint(1, top))
            used.append(key)
            lines.append("book %d S%d %d %s" % (key + (rng.choice(names),)))
        elif r < 0.8:
            key = rng.choice(used) if rng.random() < 0.7 else (rng.choice(trains + [99999]), rng.choice(coaches), rng.randint(1, top))
            lines.append("cancel %d S%d %d" % key)
        else:
            lines.append("show %d" % rng.choice(trains))
print(len(lines))
print("\n".join(lines))
