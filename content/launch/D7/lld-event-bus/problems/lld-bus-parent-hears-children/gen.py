import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
types = ["order", "paid", "upi", "card", "news", "alert"]
if kind == "large":
    types += ["t" + str(i) for i in range(20)]
people = ["asha", "ravi", "meena", "tara", "john"]
rows, made, last = [], ["-"], 0
for t in types[: 4 if kind != "large" else 20]:
    rows.append(f"type {t} {made[-1] if kind != 'mix' or rng.random() < 0.7 else rng.choice(made)}")
    made.append(t)
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.05:
        rows.append(f"bus {rng.randint(1, 2)}" if kind != "one" else "off 1")
    elif x < 0.12:
        rows.append(f"type {rng.choice(types)} {rng.choice(types + ['-'])}")
    elif x < 0.3:
        rows.append(f"on {rng.choice(types)} {rng.choice(people)}")
        last += 1
    elif x < (0.65 if kind == "once" else 0.42):
        rows.append(f"once {rng.choice(types[:4])} {rng.choice(['o1', 'o2', 'o3'])}")
        last += 1
    elif x < (0.7 if kind == "once" else 0.52):
        rows.append(f"off {rng.randint(1, max(1, min(last, 1000)))}")
    else:
        rows.append(f"emit {rng.choice(types)} m{len(rows)}")
rows.append(f"emit {types[3]} end")
print(q)
print("\n".join(rows))
