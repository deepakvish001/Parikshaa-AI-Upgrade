import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["bench", "chain", "drill", "frame", "gear", "motor", "nut", "wheel"]
if kind == "few":
    names = ["cart", "frame", "nut", "wheel"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    i = rng.randrange(len(names))
    later = names[i + 1:]
    needs = rng.sample(later, min(len(later), rng.choice([0, 1, 1, 2] if kind != "deep" else [1, 2, 2, 3])))
    tail = " ".join([names[i], str(len(needs))] + needs)
    box = rng.choice(["left", "right"])
    if x < (0.25 if len(rows) > 12 else 0.6):
        rows.append(f"put {box} {tail}")
    elif x < (0.33 if len(rows) > 12 else 0.8):
        rows.append(f"both {tail}")
    elif x < 0.86:
        rows.append(f"get {box} {names[i]}")
    elif x < 0.94:
        rows.append(f"has {box} {names[i]}")
    else:
        rows.append(f"names {box}")
rows.append(f"get left {names[0]}")
print(q)
print("\n".join(rows))
