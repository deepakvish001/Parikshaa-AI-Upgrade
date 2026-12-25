import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = q > 100
beds = {"nobeds": 0, "full": 1}.get(kind, rng.randint(1, 1000 if big else 3))
top = 1000000 if big else 10
blood = 0 if kind == "dry" else top if kind == "rich" else rng.randint(0, top)
rare = 0 if kind == "dry" else top if kind == "rich" else rng.randint(0, top)
print(beds, blood, rare, q)
for _ in range(q):
    if rng.random() < {"leave": 0.6, "full": 0.2}.get(kind, 0.15):
        print("D")
        continue
    if kind in ("short", "donor"):
        units = rng.randint(top // 2, top)
    elif kind == "bad":
        units = rng.randint(-3, 1)
    elif kind == "rich":
        units = rng.randint(1, 3)
    else:
        units = rng.choice([rng.randint(1, top), rng.randint(1, max(1, top // 20)), 0, top])
    t = 1 if kind == "donor" else rng.randint(0, 1)
    print("A", units, t)
