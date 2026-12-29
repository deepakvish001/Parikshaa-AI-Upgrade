import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, kits, rooms = [], [], []
parts = ["enemy", "ground", "prize"]
top = 60 if kind == "deep" else 9
while len(rows) < q - 1:
    x = rng.random()
    levels = [i + 1 for i, k in enumerate(kits) if k == "level"]
    if len(kits) < 3 or (len(kits) < top and x < (0.3 if kind == "deep" else 0.12)):
        k = ["forest", "own", "snow"][len(kits)] if len(kits) < 3 else rng.choice(["level"] * 6 + ["own"])
        if k == "own":
            rows.append(f"kit own {rng.choice(['moss', 'sand', 'fire'])} {rng.randint(1, 40)}")
        elif k == "level":
            p = len(kits) if kind == "deep" and rng.random() < 0.8 else rng.randint(1, len(kits))
            rows.append(f"kit level {p}")
        else:
            rows.append("kit " + k)
        kits.append(k)
    elif not rooms or x < 0.36:
        k = rng.choice(levels) if levels and rng.random() < 0.8 else rng.randint(1, len(kits))
        rows.append(f"room {k}")
        rooms.append(k)
    elif x < 0.42:
        rows.append(f"use {rng.randint(max(1, len(rooms) - 5), len(rooms))}")
    elif x < 0.56 and levels:
        k = rng.choice(levels)
        s = rng.randint(1, min(3, k - 1)) if rng.random() < 0.6 else rng.randint(1, k - 1)
        rows.append(f"replace {k} {rng.choice(parts)} {s}")
    elif x < 0.63 and levels:
        rows.append(f"restore {rng.choice(levels)} {rng.choice(parts)}")
    elif x < 0.86:
        rows.append(f"hit {rng.choice([1, rng.randint(1, 100), rng.randint(20, 60)])}")
    else:
        rows.append(rng.choice(["look", "look", "coins"]))
rows.append("coins")
print(q)
print("\n".join(rows))
