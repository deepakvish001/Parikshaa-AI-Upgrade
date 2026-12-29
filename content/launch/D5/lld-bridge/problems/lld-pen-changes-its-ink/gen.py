import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
inks, pens = [], []
words = "a to tea mango river window monsoon elephant".split()
high = 60 if kind == "large" else 14
while len(rows) < q - 1:
    x = rng.random()
    if not inks or x < 0.1:
        i = f"i{len(inks) + 1}"
        k = "magic" if kind == "own" and rng.random() < 0.6 else rng.choice(["bottle", "gel", "bottle", "gel", "magic"])
        rows.append(f"{k} {i}" + ("" if k == "magic" else f" {rng.choice(['red', 'blue', 'green'])} {rng.randint(1, high)}"))
        inks.append(i)
    elif not pens or (len(pens) < 5 and x < 0.16):
        pens.append(f"p{len(pens) + 1}")
        rows.append(f"pen {pens[-1]} {rng.choice(inks[-3:])}")
    elif x < 0.55:
        rows.append(f"write {rng.choice(pens)} {rng.choice(words)}")
    elif x < 0.72:
        rows.append(f"change {rng.choice(pens)} {rng.choice(inks[-4:])}")
    else:
        rows.append(f"{rng.choice(['page', 'page', 'used'])} {rng.choice(pens)}")
if not pens:
    rows = ["magic i1", "pen p1 i1"]
    q = 3
    pens = ["p1"]
rows.append(f"page {rng.choice(pens)}")
print(q)
print("\n".join(rows))
