import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["lab1", "lab2", "office"][:1 if kind == "one" else 3]
systems = ["mint", "puppy", "bsd", "zed9"]
rows = []
for n in names:
    rows += [f"pc {n} {rng.choice([256, 512, 513])}", f"disk {rng.randint(0, 1)} {rng.choice(systems)}"]
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.03:
        rows.append(f"pc {rng.choice(names)} {rng.randint(1, 4096) if kind == 'large' else rng.choice([256, 512])}")
    elif x < 0.12:
        rows.append(f"use {rng.choice(names)}")
    elif x < 0.17:
        rows.append(f"power {rng.choice([0, 1, 1, 1])}")
    elif x < 0.24:
        rows.append(f"cpu {rng.choice([0, 1, 1])}")
    elif x < 0.32:
        rows.append(f"memory {rng.randint(0, 4096) if kind == 'large' else rng.choice([255, 256, 511, 512, 600, 1024])}")
    elif x < 0.42:
        rows.append(f"disk {rng.randint(0, 1)} {rng.choice(systems)}")
    elif x < 0.47:
        rows.append(f"wipe {rng.randint(0, 1)}")
    elif x < 0.75:
        rows.append("boot")
    else:
        rows.append("shutdown")
rows.append("boot")
print(len(rows))
print("\n".join(rows))
