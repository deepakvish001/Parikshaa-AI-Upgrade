import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A
rows = [str(q)]
for _ in range(q):
    tm = "bad" if rng.random() < {"taken": 0.0, "lost": 0.8}.get(kind, 0.15) else "ok"
    jm = rng.choice(["ret", "later", "throw", "reject"])
    gm = rng.choice(["done", "slow", "throw", "reject"])
    if kind == "calm":
        jm = rng.choice(["ret", "later"])
        gm = rng.choice(["done", "slow"])
    if kind == "stormy":
        jm = rng.choice(["throw", "reject"])
    if kind == "badgive":
        gm = rng.choice(["throw", "reject"])
    top = 3 if kind == "small" else 1000
    rows.append(f"{tm} {rng.randint(0, top)} {jm} {rng.randint(0, top)} {gm} {rng.randint(0, top)}")
print("\n".join(rows))
