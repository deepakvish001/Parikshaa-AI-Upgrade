import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "bittu", "chinu", "dev", "esha", "farhan"][: 3 if kind == "few" else 6]
bells = set(names[1::2])
rows = [("bell " if n in bells else "inbox ") + n for n in names]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.3:
        rows.append("join " + rng.choice(names))
    elif x < 0.3 + (0.05 if kind == "large" else 0.2):
        rows.append("leave " + rng.choice(names))
    elif x < 0.8:
        rows.append("publish " + rng.choice(["mon", "tue", "wed", "extra-1"]))
    elif kind != "large" or rng.random() < 0.05:
        rows.append("show " + rng.choice([n for n in names if n not in bells]))
rows.append("show " + names[0])
print(q)
print("\n".join(rows))
