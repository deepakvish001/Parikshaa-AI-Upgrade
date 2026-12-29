import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pcs = ["home", "lab"] if kind != "many" else ["home", "lab", "shop", "desk"]
names = ["p1", "p2", "m1", "m2", "m3", "f1", "f2"]
big = kind == "large"
w = lambda: rng.randint(1, 1000 if big else 60)
def pc(c):
    supply = rng.randint(3000, 100000) if big else rng.randint(60, 260)
    return f"pc {c} {rng.choice(['s1', 's2'])} {rng.randint(0, 20 if big else 3)} {supply}"
if big:
    names += [f"x{i}" for i in range(30)]
rows = [pc(c) for c in pcs]
while len(rows) < q - 1:
    x = rng.random()
    c, n = rng.choice(pcs), rng.choice(names)
    if x < 0.03:
        rows.append(pc(c))
    elif x < 0.17:
        rows.append(f"cpu {c} {n} {w()} {rng.choice(['s1', 's2'])}")
    elif x < 0.35:
        rows.append(f"ram {c} {n} {w()}")
    elif x < 0.5:
        rows.append(f"fan {c} {n} {w()}")
    elif x < 0.62:
        rows.append(f"speed {c} {n} {w()}")
    elif x < 0.72:
        rows.append(f"remove {c} {n}")
    elif x < 0.84:
        rows.append(f"need {c}")
    elif x < 0.92:
        rows.append(f"count {c} {rng.choice(['processor', 'memory', 'fan'])}")
    else:
        rows.append(f"names {c}")
rows.append(f"need {pcs[0]}")
print(q)
print("\n".join(rows))
