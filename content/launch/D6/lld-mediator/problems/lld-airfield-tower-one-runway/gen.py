import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["ai", "vt", "go", "uk", "sg", "qp"]
most = 120 if kind == "large" else rng.randint(5, 9)
rows, planes, drones = [], [], []
def add():
    i = len(planes) + len(drones)
    name = pool[i % 6] + str(i)
    tower = rng.choice(["north", "north", "north", "south"])
    if i > 1 and rng.random() < (0.5 if kind == "drones" else 0.25):
        drones.append(name)
        rows.append(f"drone {name} {rng.choice([0, 20, 50, 80, 120])} {tower}")
    else:
        planes.append(name)
        rows.append(f"plane {name} {rng.choice([20, 50, 50, 80, 100, 130])} {tower}")
    rows.append(f"land {name}")
add()
add()
while len(rows) < q - 2:
    x = rng.random()
    everyone = planes + drones
    if len(everyone) < most and x < 0.15:
        add()
    elif x < 0.4:
        rows.append(f"land {rng.choice(everyone)}")
    elif x < 0.6:
        rows.append(f"leave {rng.choice(planes)}")
    elif x < 0.66:
        rows.append(f"divert {rng.choice(everyone)}")
    elif x < 0.78:
        rows.append(f"burn {rng.choice(planes)} {rng.choice([10, 30, 30, 60])}")
    elif x < 0.82 and drones:
        rows.append(f"raise {rng.choice(drones)} {rng.choice([0, 50, 80, 150])}")
    elif x < 0.91:
        rows.append(f"state {rng.choice(planes)}")
    elif kind != "large" or x < 0.94:
        rows.append(f"list {rng.choice(['north', 'north', 'south'])}")
while len(rows) < q:
    rows.append(rng.choice(["list north", "list south"]))
print(q)
print("\n".join(rows))
