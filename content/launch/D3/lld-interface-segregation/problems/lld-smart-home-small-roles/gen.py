import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = [f"d{i}" for i in range(30 if kind == "many" else 5)]
home, buttons, rows = {}, 0, []
while len(rows) < q - 1:
    x = rng.random()
    if not home or x < (0.2 if len(home) < len(names) else 0.04):
        name = rng.choice(names)
        what = rng.choice(["thermo", "plug", "light", "fan", "fan"] if kind == "fans" else ["thermo", "plug", "light", "light", "fan"])
        rows.append(f"{what} {name}" + (f" {rng.randint(0, 60)}" if what == "thermo" else ""))
        home[name] = what
        continue
    name = rng.choice(sorted(home))
    if x < 0.3:
        rows.append(f"attach {name}")
        buttons += home[name] != "thermo"
    elif x < 0.5:
        rows.append(f"press {rng.randint(0, buttons + 1) if rng.random() < 0.1 else rng.randint(1, max(1, buttons))}")
    elif x < 0.55:
        rows.append("alloff")
    elif x < 0.62:
        rows.append(f"roles {name}")
    elif x < 0.72:
        rows.append(f"dim {name} {rng.choice([0, 0, 1, 100, rng.randint(0, 100)])}")
    elif x < 0.88:
        rows.append(f"{rng.choice(['on', 'off', 'state'])} {name}")
    elif home[name] == "fan":
        rows.append(f"calls {name}")
    else:
        rows.append(f"read {name}")
rows.append("alloff")
print(q)
print("\n".join(rows))
