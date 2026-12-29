import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["tea", "idli", "lunch", "south", "thali", "sweet"]
menus, others = [[]], []
rows = []

def text(p):
    return "/".join(p) or "-"

while len(rows) < q:
    x = rng.random()
    if kind == "deep" and x < 0.3:
        base = max(menus, key=len)
    else:
        base = rng.choice(menus)
    if rng.random() < 0.08:
        base = base + [rng.choice(pool)]
    if x < 0.65 and len(base) < 18:
        k = rng.choice(["menu", "dish", "combo"]) if kind != "deep" else rng.choice(["menu", "menu", "combo"])
        name = rng.choice(pool) if kind != "large" else rng.choice(pool) + str(rng.randint(1, 40))
        row = f"{k} {text(base)} {name}"
        if k != "menu":
            row += f" {rng.randint(1, 1000 if kind == 'large' else 90)}"
        free = rng.choice(pool)
        if k == "combo":
            row += " " + free
        rows.append(row)
        if base in menus and base + [name] not in menus + others:
            (menus if k == "menu" else others).append(base + [name])
            if k == "combo":
                others.append(base + [name, free])
    else:
        p = rng.choice(menus + others * 2) if rng.random() < 0.85 else base + [rng.choice(pool)]
        rows.append(f"show {text(p)}")
rows[-1] = "show -"
print(q)
print("\n".join(rows))
