import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["kitchen", "hall", "study", "store", "bath"][: 3 if kind == "few" else 5]
big = 100 if kind == "large" else 9
rows = []
while len(rows) < q - 1:
    x = rng.random()
    h, r = rng.choice("ab"), rng.choice(pool)
    if x < 0.32:
        rows.append(f"add {h} {r} {rng.randint(1, big)} {rng.randint(1, big)}")
    elif x < 0.42:
        rows.append(f"widen {h} {r} {rng.randint(1, big)}")
    elif x < 0.52:
        rows.append(f"remove {h} {r}")
    elif x < 0.57:
        rows.append(f"down {h}")
    elif x < 0.7:
        rows.append(f"enter {h} {r}")
    elif x < 0.85:
        rows.append("look")
    else:
        rows.append(f"area {h}")
rows.append("look" if seed % 2 else "area a")
print(q)
print("\n".join(rows))
