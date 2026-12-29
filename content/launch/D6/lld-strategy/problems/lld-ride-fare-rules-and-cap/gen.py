import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
names = [f"r{i}" for i in range(12 if big else 4)]
areas = ["park", "lake", "fort"]
top = 1000 if big else 9
depth = {"f0": 0}
rows = [f"fare f0 km {rng.randint(0, top)} {rng.randint(1, top)}", "desk f0"]


def add_fare():
    f = f"f{rng.randint(0, 5)}"
    g = rng.choice(sorted(depth))
    k = rng.choice(["km", "minute", "surge", "cap", "round"])
    if kind == "own" and k == "minute":
        k = "round"
    if depth[g] >= 5 and k not in ("km", "minute"):
        k = "km"
    if k in ("km", "minute"):
        depth[f] = 0
        return f"fare {f} {k} {rng.randint(0, top)} {rng.randint(0, top)}"
    depth[f] = depth[g] + 1
    x = rng.randint(1, 300) if k == "surge" else rng.randint(2, top) if k == "round" else rng.randint(1, 100000 if big else 60)
    return f"fare {f} {k} {g} {x}"


def add_rule():
    head = f"rule {rng.choice(names)} {rng.choice(sorted(depth))}"
    k = rng.choice(["area", "area", "hours"] if kind == "own" else ["hours", "hours", "longer", "area"])
    if k == "hours":
        a, b = rng.sample(range(24), 2)
        return f"{head} hours {a} {b}"
    return f"{head} longer {rng.randint(0, top)}" if k == "longer" else f"{head} area {rng.choice(areas)}"


while len(rows) < q - 1:
    x = rng.random()
    if x < 0.15:
        rows.append(add_fare())
    elif x < 0.17:
        rows.append(f"desk {rng.choice(sorted(depth))}")
    elif x < 0.32:
        rows.append(add_rule())
    elif x < 0.37:
        rows.append(f"drop {rng.choice(names)}")
    elif x < 0.52:
        rows.append(f"cap {rng.choice(names)} {rng.randint(1, 100000 if big else 80)}")
    else:
        rows.append(f"ride {rng.randint(0, top)} {rng.randint(0, top)} {rng.randint(0, 23)} {rng.choice(areas)}")
rows.append(f"ride 9 9 {rng.randint(0, 23)} park")
print(q)
print("\n".join(rows))
