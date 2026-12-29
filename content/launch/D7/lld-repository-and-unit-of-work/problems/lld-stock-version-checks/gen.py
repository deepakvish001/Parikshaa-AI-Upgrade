import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
items = [f"i{i}" for i in range(1, 31 if big else 3)]
users = ["asha", "ravi", "zoya"]
top = 1000000 if big else 6
rows = [f"add {items[0]} {rng.randint(0, top)}"]
while len(rows) < q - 1:
    x = rng.random()
    item = rng.choice(items)
    if x < 0.08:
        rows.append(f"add {item} {rng.randint(0, top)}")
    elif x < 0.2:
        rows.append(f"open {rng.choice(users)} {item}")
    elif x < 0.36:
        rows.append(f"save {rng.choice(users)} {rng.randint(0, top)}")
    elif x < 0.52:
        rows.append(f"busy {rng.randint(1, 4)} {rng.randint(0, top)}")
    elif x < 0.57:
        rows.append(f"tries {rng.randint(1, 4)}")
    elif x < 0.72:
        rows.append(f"take {item} {rng.randint(1, top // 2)}")
    elif x < 0.82:
        rows.append(f"double {item}")
    elif x < 0.93:
        rows.append(f"show {item}")
    else:
        rows.append("calls")
rows.append("calls")
print(q)
print("\n".join(rows))
