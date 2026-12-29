import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
names = ["a", "b", "c", "d", "e"] + ([f"c{i}" for i in range(25)] if big else [])
made = ["x", "y", "z"]
top = 1000 if big else 12
def effect(e):
    b = rng.randint(0, top // 2)
    t = rng.randint(b + 1, top)
    k = rng.choice(["steady", "fade", "blink"])
    lv = rng.randint(1, 1000 if big else 20)
    return f"{k} {e} {b} {t} {lv}" + (f" {rng.randint(0, 100 if big else 5)}" if k == "fade" else "")
rows = [effect(e) for e in made] + [f"clip {n} {rng.randint(top // 2, top)}" for n in names[:2]]
while len(rows) < q - 2:
    x = rng.random()
    n, e = rng.choice(names), rng.choice(made)
    if x < 0.12:
        rows.append(f"clip {n} {rng.randint(top // 2, top)}")
    elif x < 0.18:
        rows.append(effect(e))
    elif x < 0.23:
        rows.append(f"raise {e} {rng.randint(1, 9)}")
    elif x < 0.4:
        rows.append(f"put {n} {e}")
    elif x < 0.54:
        rows.append(f"split {n} {rng.randint(0 if kind == 'small' else 1, top // 2)} {rng.choice(names)}")
    elif x < 0.6:
        rows.append(f"boost {n} {rng.randint(1, 9)}")
    elif x < 0.67:
        rows.append(f"remove {n}")
    elif x < 0.7 and not big:
        rows.append(f"open {rng.choice(['main', 'cut'])}")
    elif x < 0.88:
        rows.append(f"level {rng.randint(0, top * (8 if big else 3))}")
    elif x < 0.93:
        rows.append("clips")
    else:
        rows.append(f"effects {n}")
rows += ["clips", f"level {rng.randint(0, top)}"]
print(q)
print("\n".join(rows))
