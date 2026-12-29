import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
pool = ["app", "db", "log", "mail", "clock", "bill"]
if kind == "ladder":
    n = q - 6
    order = list(range(n))
    rng.shuffle(order)
    for i in order:
        needs = [f"p{j}" for j in (i - 1, i - 2, i - 1) if j >= 0]
        rows.append(f"add p{i} {len(needs)} " + " ".join(needs) if needs else f"add p{i} 0")
    rows += [f"get p{n // 2}", f"get p{n - 1}", "close", "get p1", f"get p{n - 1}", "close"]
elif kind == "chain":
    n = q - 4
    order = list(range(n))
    rng.shuffle(order)
    for i in order:
        rows.append(f"add c{i} 1 c{i + 1}")
    rows += ["get c0", f"add c{n} 1 c{n // 2}", "get c0", f"get c{n - 1}"]
else:
    box = 0
    added = []
    while len(rows) < q - 2:
        x = rng.random()
        if x < 0.06 and len(added) > 2:
            box += 1
            added = []
            rows.append(f"in w{box}")
        elif x < 0.5:
            name = rng.choice(pool)
            later = pool[pool.index(name) + 1:]
            source = pool if rng.random() < (0.12 if kind == "mix" else 0.35) else later
            needs = [rng.choice(source) for _ in range(rng.randint(0, 3))] if source else []
            rows.append(" ".join([f"add {name} {len(needs)}"] + needs))
            added.append(name)
        elif x < 0.62 and added:
            rows.append(f"scribble {rng.choice(added)} {rng.choice(pool)}")
        elif x < 0.92:
            rows.append(f"get {rng.choice(pool[:4])}")
        else:
            rows.append("close")
    rows += ["get app", "close"]
print(len(rows))
print("\n".join(rows))
