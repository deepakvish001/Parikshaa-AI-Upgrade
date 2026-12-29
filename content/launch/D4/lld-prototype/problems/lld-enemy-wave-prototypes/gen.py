import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["bat", "wolf", "robot", "ghost"]
top = 1000 if kind == "large" else 9
rows = [f"wave {o} {rng.randint(1, top)} {rng.randint(1, top)}" for o in rng.sample(pool, 2)]
made = 0
while len(rows) < q - 2:
    x = rng.random()
    o = rng.choice(pool)
    i = rng.randint(max(1, made - 4), made + 1)
    if x < 0.02 and kind != "large":
        rows.append("new")
        made = 0
    elif x < 0.1:
        rows.append(f"wave {o} {rng.randint(1, top)} {rng.randint(1, top)}")
    elif x < 0.38:
        k = rng.choice(["fast", "weak", "named"])
        v = rng.choice(pool + ["boss", "tiny"]) if k == "named" else rng.randint(1, max(3, top // 3))
        rows.append(f"spawn {o} {k} {v}")
        made += rng.random() < 0.6
    elif x < 0.5:
        rows.append(f"split {i}")
        made += rng.random() < 0.6
    elif x < 0.68:
        rows.append(f"hurt {i} {rng.randint(1, max(4, top // 2))}")
    elif x < 0.76:
        rows.append(f"show {i}")
    elif x < 0.87:
        rows.append(f"made {o}")
    else:
        rows.append(f"alive {o}")
o = rng.choice(pool)
rows += [f"made {o}", f"alive {o}"]
print(q)
print("\n".join(rows))
