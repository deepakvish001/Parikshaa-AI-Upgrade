import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["mess", "tiffin", "steel", "big-1"][: 4 if kind != "two" else 2]
large = kind == "large"
rows, made = [], []
while len(rows) < q - 1:
    x = rng.random()
    if len(made) < 2 or x < 0.03:
        n = names[len(made)] if len(made) < 2 else rng.choice(names)
        rows.append(f"new {n} {rng.randint(1, 100 if large else 8)}")
        if n not in made:
            made.append(n)
        continue
    n = rng.choice(made)
    p = lambda: rng.randint(1, 10000 if large else 30)
    if x < 0.2:
        rows.append(f"push {n} {p()}")
    elif x < 0.4:
        k = rng.randint(1, 20 if large else 4)
        rows.append(f"many {n} {k} " + " ".join(str(p()) for _ in range(k)))
    elif x < 0.56:
        rows.append(f"move {n} {rng.choice([m for m in made if m != n])} {rng.randint(1, 20 if large else 4)}")
    elif x < 0.66:
        rows.append(f"pop {n}")
    elif x < 0.7:
        rows.append(f"sneak {n} {p()}")
    elif x < 0.82:
        rows.append(f"show {n}")
    else:
        rows.append(f"{rng.choice(['top', 'size', 'room', 'pushed'])} {n}")
rows.append(f"show {made[0]}")
print(q)
print("\n".join(rows))
