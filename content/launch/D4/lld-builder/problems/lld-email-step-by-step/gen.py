import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "ravi", "meena", "john", "salma"]
words = ["exam", "fees", "trip", "mess", "cricket", "holiday"]
drafts = "a" if kind == "one" else "abc"
rows = []
while len(rows) < q - 1:
    d, x = rng.choice(drafts), rng.random()
    if x < 0.14:
        rows.append(f"new {d}")
    elif x < 0.24:
        rows.append(f"to {d} {rng.choice(names)}")
    elif x < 0.38:
        rows.append(f"cc {d} {rng.choice(names)}")
    elif x < 0.48:
        rows.append(f"subject {d} {rng.choice(words)}")
    elif x < 0.6:
        rows.append(f"line {d} {rng.choice(words)}")
    elif x < 0.66 and kind != "refuse":
        rows.append(f"hurry {d} {rng.choice(names)} {rng.choice(words)}")
    else:
        rows.append(f"build {d}")
rows.append("build a")
print(q)
print("\n".join(rows))
