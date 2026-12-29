import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
species = ["pine", "oak", "palm"]
colours = ["green", "red", "black"]
top = 30 if kind == "large" else 4
wide = 5 if kind == "large" else 3
if kind == "large":
    species += ["neem", "teak", "fig", "sal", "birch"]
    colours += ["gold", "brown"]
rows = []
def window():
    x, y = rng.randint(1, top), rng.randint(1, top)
    return f"draw {x} {y} {min(top, x + rng.randint(0, wide))} {min(top, y + rng.randint(0, wide))}"
while len(rows) < q - 2:
    x = rng.random()
    spot = f"{rng.randint(1, top)} {rng.randint(1, top)}"
    if x < (0.6 if kind == "large" else 0.36):
        rows.append(f"plant {spot} {rng.choice(species)} {rng.choice(colours)} {rng.randint(1, 20)}")
    elif x < (0.63 if kind == "large" else 0.5):
        rows.append(f"cut {spot}")
    elif x < (0.8 if kind == "grow" else 0.68):
        rows.append(f"grow {rng.randint(1, 9)}")
    elif x < 0.86:
        rows.append(window())
    elif x < 0.92:
        rows.append("counts")
    elif x < 0.96:
        rows.append("loads")
    else:
        rows.append(f"forest {rng.choice(['home', 'hill'])}")
rows += ["counts", "loads"]
print(q)
print("\n".join(rows))
