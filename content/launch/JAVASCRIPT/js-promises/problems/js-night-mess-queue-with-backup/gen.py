import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
rolls = rng.sample(range(1, 100001 if kind != "small" else 30), q)
print(q)
for i, roll in enumerate(rolls):
    soft = {"calm": ["ok"], "dry": ["empty"], "backup": ["empty", "ok"]}.get(kind, ["ok", "empty"])
    a, b = rng.choice(soft), rng.choice(soft)
    if kind in ("small", "mix") and rng.randint(1, 8) == 1:
        a = rng.choice(["closed", "fire"])
    if kind in ("small", "mix") and rng.randint(1, 8) == 1:
        b = rng.choice(["closed", "fire"])
    if kind == "late" and i == q - 1:
        a, b = "empty", "fire"
    if kind == "backup":
        a = "empty"
    print(roll, a, rng.randint(0, 500), b, rng.randint(0, 500))
