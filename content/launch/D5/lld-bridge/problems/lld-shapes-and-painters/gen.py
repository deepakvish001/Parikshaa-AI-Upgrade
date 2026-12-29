import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
painters, shapes = [], []
top = 20 if kind == "large" else 7
while len(rows) < q - 1:
    x = rng.random()
    if not painters or x < 0.08:
        p = rng.choice(["ink", "wool", "chalk"])
        k = rng.choice(["text", "code", "stitch"] if kind != "own" else ["stitch"])
        rows.append(f"{k} {p}" + (f" {rng.choice('xoz')}" if k == "text" else ""))
        if p not in painters:
            painters.append(p)
    elif not shapes or x < 0.25:
        s = rng.choice(["wall", "gate", "roof", "mat"])
        k = rng.choice(["box", "box", "stairs", "stairs", "comb"])
        a = f" {rng.randint(1, top)}"
        if k == "box":
            a += f" {rng.randint(1, top)}"
        rows.append(f"{k} {s} {rng.choice(painters)}{a}")
        if s not in shapes:
            shapes.append(s)
    else:
        s = rng.choice(shapes)
        rows.append(rng.choice([f"draw {s}", f"draw {s}", f"grow {s} {rng.randint(2, 4)}", f"cells {s}"]))
if not shapes:
    rows = ["code ink", "stairs mat ink 3"]
    q = 3
    shapes = ["mat"]
rows.append(f"draw {rng.choice(shapes)}")
print(q)
print("\n".join(rows))
