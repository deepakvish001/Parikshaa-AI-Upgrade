import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, made, here, n = [], [], [], 0
top = 1000 if kind == "large" else 12
def make():
    global n
    n += 1
    pool = {"van": ["van", "van", "boat"], "boat": ["boat", "boat", "bus", "van"]}.get(kind, ["bus", "truck", "van", "boat", "cycle"])
    k = rng.choice(pool)
    name = k[0] + ("o" if k == "boat" else "") + str(n)
    a, b = rng.randint(1, top), rng.randint(1, top)
    if k == "truck":
        a = min(1000, a * 10)
    rows.append(f"{k} {name}" + ("" if k == "cycle" else f" {a} {b}" if k in ("van", "boat") else f" {a}"))
    made.append(name)
    rows.append("arrive " + name)
for _ in range(3):
    make()
while len(rows) < q - 4:
    x = rng.random()
    if x < 0.2:
        make()
    elif x < 0.22:
        rows.append("new")
    elif x < 0.3:
        rows.append("arrive " + rng.choice(made[-8:]))
    elif x < 0.38:
        rows.append("leave " + rng.choice(made[-8:]))
    elif x < 0.54:
        rows.append(f"people {rng.randint(1, top)}")
    elif x < 0.68:
        rows.append(f"goods {rng.randint(1, min(1000, top * 10))}")
    elif x < 0.8:
        rows.append(f"power {rng.randint(1, top)}")
    elif x < 0.9:
        rows.append("asked")
    else:
        rows.append("can " + rng.choice(["board", "load", "charge"]))
rows += ["asked", "can load", "can charge", "can board"]
print(len(rows))
print("\n".join(rows))
