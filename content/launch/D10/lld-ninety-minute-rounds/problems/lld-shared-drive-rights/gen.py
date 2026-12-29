import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
users = ["asha", "ravi", "mina", "john"]
pool = ["home", "club", "trip", "photos", "bills", "notes", "songs", "plan"]
if kind == "large":
    pool = pool[:2] + [f"it{i}" for i in range(60)]
rows = ["space asha home", "space ravi club"]
links = 0
who = lambda: rng.choice(["asha", "asha", "asha", "ravi", "ravi", "mina", "john"])
item = lambda: rng.choice(pool)
folder = lambda: rng.choice(pool[:5]) if rng.random() < 0.8 else item()
right = lambda: rng.choice(["read", "write"])
if kind != "bare":
    for x in ["trip", "photos"] if kind != "large" else pool[2:12]:
        rows.append(f"folder asha {x} home")
    rows.append("share asha home ravi write")
    rows.append("share ravi club asha write")
while len(rows) < q:
    x = rng.random()
    if x < 0.02:
        rows.append(f"drive {rng.choice(['main', 'main', 'office'])}")
    elif x < 0.05:
        rows.append(f"pass {rng.randint(1, 20)}")
    elif x < 0.08:
        rows.append(f"space {who()} {rng.choice(pool[:3])}")
    elif x < 0.22:
        rows.append(f"{rng.choice(['folder', 'folder', 'file'])} {who()} {item()} {folder()}")
    elif x < 0.38:
        rows.append(f"share {who()} {item()} {rng.choice(users)} {rng.choice(['none', 'read', 'write', 'write'])}")
    elif x < (0.52 if kind == "moves" else 0.46):
        rows.append(f"move {who()} {item()} {folder()}")
    elif x < 0.55:
        rows.append(f"remove {who()} {rng.choice(pool[2:])}" if rng.random() < 0.6 else f"names {who()} {folder()}")
    elif x < 0.68:
        rows.append(f"can {rng.choice(users)} {item()} {right()}")
    elif x < 0.74:
        rows.append(f"names {rng.choice(users)} {folder()}")
    elif x < 0.82:
        rows.append(f"link {who()} {item()} {right()} {rng.choice([5, 20, 60, 500])}")
        links += 1
    elif x < 0.84:
        rows.append(f"cut {who()} link{rng.randint(1, max(1, links))}")
    else:
        rows.append(f"bylink link{rng.randint(max(1, links // 2 - 8), max(1, links * 2 // 3))} {item()} {right()}")
rows = rows[:q]
print(len(rows))
print("\n".join(rows))
