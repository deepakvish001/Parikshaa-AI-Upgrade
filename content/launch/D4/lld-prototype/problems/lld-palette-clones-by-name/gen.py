import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["ok", "volume", "logo", "back", "zoom"]
if kind == "wide":
    names += [f"w{i}" for i in range(60)]
top = 1000 if kind == "wide" else 60
rows = ["stamp paid 30", "save 1 logo 1"]
made = 1
while len(rows) < q - 1:
    x = rng.random()
    p = rng.randint(1, 2)
    i = rng.randint(max(1, made - 4), made + (rng.random() < 0.05))
    if x < 0.15:
        k = rng.choice(["button", "slider", "stamp"] if kind != "own" else ["stamp"])
        if k == "button":
            rows.append(f"button {rng.choice(['save', 'send', 'help'])} {rng.randint(1, top)}")
        elif k == "slider":
            low = rng.randint(0, 50)
            rows.append(f"slider {low} {rng.randint(low + 1, 100)} {rng.randint(1, top)}")
        else:
            rows.append(f"stamp {rng.choice(['paid', 'late', 'new'])} {rng.randint(1, top)}")
        made += 1
    elif x < 0.33:
        rows.append(f"save {p} {rng.choice(names)} {i}")
    elif x < 0.58:
        rows.append(f"create {p} {rng.choice(names)}")
        made += rng.random() < 0.6
    elif x < 0.76:
        rows.append(f"resize {i} {rng.randint(1, top)}")
    elif x < 0.88:
        rows.append(f"show {i}")
    elif x < 0.93:
        rows.append(f"remove {p} {rng.choice(names)}")
    else:
        rows.append(f"names {p}")
rows.append("names 1")
print(q)
print("\n".join(rows))
