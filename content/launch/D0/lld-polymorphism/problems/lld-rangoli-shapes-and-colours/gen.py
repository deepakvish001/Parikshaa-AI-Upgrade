import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
R = 1000 if kind == "large" else 6
rows, depth = [], []
colours = ["red", "yellow", "white", "green", "blue", "pink"]
if kind == "large":
    colours = [c + str(i) for c in colours for i in range(40)]
limit = 200 if q > 500 else q
while len(rows) < q - 1:
    x = rng.random()
    p = lambda: rng.randint(-R, R)
    if x < 0.45 and len(depth) < limit:
        c = rng.choice(colours)
        k = rng.choice(["circle", "rect", "diamond", "cut", "cut"] if kind != "diamond" else ["diamond", "diamond", "cut", "rect"])
        if k == "cut" and depth:
            i, j = rng.randint(1, len(depth)), rng.randint(max(1, len(depth) - 3), len(depth))
            d = 1 + max(depth[i - 1], depth[j - 1])
            if d > 3:
                continue
            depth.append(d)
            rows.append(f"cut {c} {i} {j}")
        elif k == "rect":
            a, b = sorted([p(), p()]), sorted([p(), p()])
            depth.append(0)
            rows.append(f"rect {c} {a[0]} {b[0]} {a[1]} {b[1]}")
        else:
            depth.append(0)
            rows.append(f"{'diamond' if k == 'cut' else k} {c} {p()} {p()} {rng.randint(1, R)}")
    else:
        rows.append(f"{rng.choice(['colour', 'layers'])} {p()} {p()}")
rows.append("layers 0 0")
print(q)
print("\n".join(rows))
