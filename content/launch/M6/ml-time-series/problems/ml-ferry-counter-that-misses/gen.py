import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = n if kind in ("full", "holes") else rng.randint(1, n)
    level, trend = rng.randint(50, 400) * 1.0, rng.randint(-20, 20) / 4
    spread = rng.choice([0, 1, 4, 25, 100])
    shake, bend = rng.choice([0, 0.5, 2, 9]), rng.choice([0, 0.05, 0.3, 1])
    noise = rng.choice([1, 2.5, 9, 40])
    hole = {"mix": 0.3, "gaps": 0.6, "none": 0.0, "full": 0.2, "holes": 0.9, "sure": 0.3, "first": 0.2}[kind]
    if kind == "sure":
        spread = shake = bend = 0
        if rng.random() < 0.5:
            bend = 0.3
    if kind in ("full", "holes"):
        level, trend, shake, bend = 2500.0, 0.0, 2, 0.01
    head = "%d %.2f %.2f %.2f %.2f %.2f %.2f" % (k, level, trend, spread, shake, bend, noise)
    if kind != "sure":
        level += rng.gauss(0, 5)
    row = []
    for i in range(k):
        if rng.random() < hole or (kind == "first" and i < 2):
            row.append("-")
        else:
            row.append("%.2f" % min(5000, max(0, level + rng.gauss(0, noise ** 0.5))))
        level += trend + rng.gauss(0, shake ** 0.5)
        trend += rng.gauss(0, bend ** 0.5)
        if kind in ("full", "holes"):
            trend = 0.98 * trend - 0.0005 * (level - 2500)
    out += [head, " ".join(row)]
print("\n".join(out))
