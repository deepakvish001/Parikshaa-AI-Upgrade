import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, limit, crops, kind = A[0], A[1], A[2], A[3], A[4]
base = ["ajwain", "arhar", "bajra", "besan", "chana", "dhania", "garlic", "ginger", "jeera", "jowar", "lemon", "maize",
        "masoor", "methi", "moong", "mustard", "onion", "pea", "potato", "ragi", "rice", "sesame", "tomato", "urad", "wheat"]
names = base[:]
while len(names) < crops:
    names.append(rng.choice(base)[:5] + "".join(rng.choice("abcxyz") for _ in range(3)))
rng.shuffle(names)
names = sorted(names[:crops])
out, pos = [], 0
while len(out) < n:
    if kind == "wave":
        pos = (pos + rng.choice([0, 0, 1, 1, 2])) % len(names)
        near = names[pos]
    elif kind == "hot" and rng.random() < 0.6:
        near = names[rng.randrange(min(3, len(names)))]
    else:
        near = rng.choice(names)
    if rng.random() < (0.72 if n > 100 else 0.6):
        out.append(f"put {near} {rng.randint(10, 200)}")
    else:
        r = rng.random()
        who = rng.choice(names) if r < 0.8 else rng.choice(base + ["aam", "zeera"])
        out.append(f"get {who}")
print(len(out) + 1)
print(limit)
print("\n".join(out))
