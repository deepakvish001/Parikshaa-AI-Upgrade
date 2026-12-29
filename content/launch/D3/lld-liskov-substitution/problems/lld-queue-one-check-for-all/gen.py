import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["bill", "poster", "exam", "map"]
rows = []
odd = ["silent", "liar", "keeper", "stack", "sticky"]
mine = ["bounded", "bounded", "norepeat", "norepeat", "plain"]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.05 or not rows:
        rows.append(f"new {rng.choice(mine)} {rng.randint(1, 3)}")
    elif x < (0.6 if kind == "check" else 0.25):
        k = rng.randint(1, 50 if kind == "large" else 6)
        limit = rng.randint(1, 60 if kind == "large" else 4)
        names = [rng.choice(pool) if rng.random() < 0.5 else f"job{i}" for i in range(k)]
        rows.append(f"check {rng.choice(odd + mine)} {limit} {' '.join(names)}")
    elif x < 0.8:
        rows.append(f"offer {rng.choice(pool)}")
    else:
        rows.append(rng.choice(["take", "take", "size"]))
rows.append("size")
print(len(rows))
print("\n".join(rows))
