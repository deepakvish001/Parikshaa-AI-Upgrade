import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["goa", "agra", "puri", "leh", "ooty"][: 2 if kind == "same" else 5]
rows, n = [], 0
while len(rows) < q - 1:
    x = rng.random()
    if n == 0 or x < (0.25 if kind != "large" else 0.4):
        rows.append(f"{'plain' if rng.random() < 0.2 else 'add'} {rng.choice(names)}")
        n += 1
    elif x < 0.42:
        size = 0 if kind == "zero" and rng.random() < 0.6 else rng.randint(0, 9999 if kind == "large" else 30)
        rows.append(f"file {rng.choice(names)} {size}")
    elif x < 0.55:
        rows.append("log")
    else:
        rows.append(f"{rng.choice(['show', 'show', 'show', 'ready', 'name'])} {rng.randint(max(1, n - 5), n)}")
rows.append("log")
print(q)
print("\n".join(rows))
