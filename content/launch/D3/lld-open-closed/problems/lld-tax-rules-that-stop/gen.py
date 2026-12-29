import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
goods = ["food", "gadget", "cloth", "book"]
names = ["small", "vat", "green", "luxury", "city", "road", "fest", "basic"]
top = 1000000 if kind == "large" else 300
rows = []
have = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.05:
        rows.append("new")
        have = []
    elif x < 0.45:
        name = rng.choice(names)
        place = "-" if rng.random() < 0.4 else rng.choice(have or names) if rng.random() < 0.8 else rng.choice(names)
        k = rng.choice(["percent", "free", "cess"] if kind != "own" else ["cess", "cess", "percent"])
        if k == "percent":
            rows.append(f"percent {place} {name} {rng.choice(goods)} {rng.randint(1, 50)}")
        elif k == "free":
            rows.append(f"free {place} {name} {rng.randint(1, top // 2)}")
        else:
            rows.append(f"cess {place} {name} {rng.randint(1, top)} {rng.randint(0, 10000 if kind == 'large' else 30)} {rng.choice(['yes', 'no'])}")
        if name not in have and (place == "-" or place in have):
            have.append(name)
    elif x < 0.7:
        rows.append(f"tax {rng.choice(goods)} {rng.randint(1, top)}")
    elif x < 0.92:
        rows.append(f"trail {rng.choice(goods)} {rng.randint(1, top)}")
    else:
        rows.append("asked")
rows.append("asked")
print(q)
print("\n".join(rows))
