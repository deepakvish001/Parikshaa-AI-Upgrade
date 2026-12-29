import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["mon", "tue", "wed", "thu"][: 2 if kind == "two" else 4]
items = ["rice", "dal", "salt", "tea", "oil", "soap"][: 3 if kind == "two" else 6]
big = kind == "large"
rows = []
while len(rows) < q - 1:
    x = rng.random()
    o, i = rng.choice(names), rng.choice(items)
    if x < 0.3:
        rows.append(f"add {o} {i} {rng.randint(1, 10000 if big else 30)} {rng.randint(1, 100 if big else 5)}")
    elif x < 0.48:
        rows.append(f"set {o} {i} {rng.choice([0, rng.randint(1, 9), rng.randint(1, 100 if big else 9)])}")
    elif x < 0.6:
        rows.append(f"copy {o} {rng.choice(names)}")
    elif x < 0.66:
        rows.append(f"scribble {o}")
    elif x < 0.83:
        rows.append(f"total {o}")
    else:
        rows.append(f"show {o}")
rows.append(f"show {names[0]}")
print(q)
print("\n".join(rows))
