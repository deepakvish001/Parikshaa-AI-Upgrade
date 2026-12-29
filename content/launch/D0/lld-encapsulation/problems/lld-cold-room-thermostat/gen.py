import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 1000 if kind == "large" else 12
names = ["milk", "curd", "ghee", "paneer"][: 2 if kind == "two" else 4]
def pair():
    return sorted([rng.randint(-top, top), rng.randint(-top, top)])
rows = []
for n in names:
    a, b = pair()
    rows.append(f"room {n} {a} {b}")
while len(rows) < q - 1:
    x, n = rng.random(), rng.choice(names)
    if x < 0.03:
        a, b = pair()
        rows.append(f"room {n} {a} {b}")
    elif x < 0.35:
        rows.append(f"read {n} {rng.randint(-top, top)}")
    elif x < 0.6:
        a, b = pair()
        if rng.random() < 0.15:
            a, b = b, a
        rows.append(f"limits {n} {a} {b}")
    else:
        rows.append(f"{rng.choice(['now', 'now', 'bad'])} {n}")
rows.append(f"now {names[0]}")
print(q)
print("\n".join(rows))
