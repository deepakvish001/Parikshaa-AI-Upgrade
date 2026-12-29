import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top, many = (300, 1000) if kind == "large" else (12, 5) if kind == "tiny" else (60, 20)
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.06 and kind != "large":
        rows.append("new")
    elif x < 0.55:
        k = "corner" if kind == "own" and rng.random() < 0.7 else rng.choice(["square", "rect", "corner"])
        n = rng.randint(1, many)
        if k == "square":
            rows.append(f"square {rng.randint(1, top)} {n}")
        elif k == "rect":
            rows.append(f"rect {rng.randint(1, top)} {rng.randint(1, top)} {n}")
        else:
            s = rng.randint(2, top)
            rows.append(f"corner {s} {rng.randint(1, s - 1)} {n}")
    else:
        rows.append(rng.choice(["area", f"cost {rng.randint(1, 5000 if kind != 'tiny' else 90)}"]))
rows.append(f"cost {rng.randint(1, 5000)}")
print(q)
print("\n".join(rows))
