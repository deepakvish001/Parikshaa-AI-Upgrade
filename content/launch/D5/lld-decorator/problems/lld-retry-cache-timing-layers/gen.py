import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
keys = ["rice", "milk", "salt", "oil"]
names = ["shop", "home", "app"]
large = kind == "large"
rows, made = [f"set rice {rng.randint(0, 99)}", f"slow {rng.choice([0, 5, 10])}"], []
def new():
    x = rng.choice(names)
    tail = f"{rng.randint(1, 4)} {rng.randint(0, 1000 if large else 10)} {rng.randint(0, 1000 if large else 60)}"
    if rng.random() < (0.7 if kind == "stack" else 0.25):
        rows.append(f"stack {x} {''.join(rng.choice('rct') for _ in range(rng.randint(1, 3)))} {tail}")
    else:
        rows.append(f"client {x} {tail}")
    if x not in made:
        made.append(x)
new()
while len(rows) < q - 2:
    r = rng.random()
    if r < 0.05:
        new()
    elif r < 0.15:
        rows.append(f"set {rng.choice(keys)} {rng.randint(0, 1000000 if large else 99)}")
    elif r < 0.19:
        rows.append(f"slow {rng.randint(0, 1000) if large else rng.choice([0, 5, 10, 20])}")
    elif r < (0.42 if kind == "fail" else 0.29):
        rows.append(f"fail {rng.randint(0, 100) if large and rng.random() < 0.1 else rng.randint(1, 6)}")
    elif r < 0.5:
        rows.append(f"pass {rng.randint(0, 1000 if large else 30)}")
    elif r < 0.85:
        rows.append(f"ask {rng.choice(made)} {rng.choice(keys if rng.random() < 0.4 else keys[:2])}")
    else:
        rows.append(f"counts {rng.choice(made)}" if rng.random() < 0.8 else "visits")
rows += [f"counts {made[0]}", "visits"]
print(len(rows))
print("\n".join(rows))
