import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["lab", "arts", "maths", "music"]
staff = ["asha", "bose", "chitra", "dev", "esha"]
ids = ["d1", "d2"]
rows = ["top d1 college", "open d2 d1 lab"] + [f"teacher {t}" for t in staff[:4]]
limit = 150 if kind == "large" else 12
odd = 0
while len(rows) < q - 2:
    x = rng.random()
    d, t = rng.choice(ids), rng.choice(staff if rng.random() < 0.2 else staff[:4])
    if x < 0.13 and len(ids) < limit:
        new = f"d{len(ids) + 1}"
        under = ids[-1] if kind == "deep" else d
        rows.append(f"open {new} {under} {rng.choice(names[:2])}")
        ids.append(new)
    elif x < 0.15 and odd < 40:
        odd += 1
        rows.append(f"open {d} d1 lab" if rng.random() < 0.5 else f"open d999 d998 lab")
    elif x < 0.23:
        rows.append(f"head {d} {t}")
    elif x < 0.5:
        rows.append(f"engage {d} {t} {rng.randint(1, 9) if rng.random() < 0.9 else rng.randint(10, 30)}")
    elif x < 0.6:
        rows.append(f"load {t}")
    elif x < 0.68:
        rows.append(f"who {d}")
    elif x < 0.75:
        rows.append(f"path {d}")
    elif x < 0.84:
        rows.append(f"hours {d}")
    elif x < 0.93:
        rows.append(f"people {d}")
    elif x < (0.94 if kind == "large" else 0.97):
        rows.append(f"close {d}")
    else:
        rows.append("people d1")
rows += ["load asha", "people d1"]
print(q)
print("\n".join(rows))
