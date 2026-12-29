import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SKILLS = ["packing", "forklift", "loading", "welding", "driving"]
def value(field):
    if rng.random() < (0.45 if kind == "empty" else 0.12):
        return None
    if field == "skills":
        return rng.sample(SKILLS, rng.randint(0, 3 if kind != "order" else 5))
    if field == "rate":
        return rng.choice([0, 0, 6500, 7000, 7250])
    if field == "nights":
        return rng.random() < 0.5
    return rng.choice({"name": ["Asha Kale", "José Lobo", "रवि"], "phone": ["7000010001", "7000010002", ""], "upi": ["asha@bank", "ravi@bank", ""]}[field])
FIELDS = ["name", "phone", "upi", "rate", "nights", "skills"]
print(t)
for _ in range(t):
    codes = ["W%d" % i for i in range(1, rng.randint(1, n) + 1)]
    saved, tonight = {}, []
    for code in codes:
        if rng.random() < 0.85:
            saved[code] = {f: value(f) for f in FIELDS if rng.random() < 0.85}
        if rng.random() < 0.85:
            row = {"code": code}
            for f in FIELDS:
                if rng.random() < (0.5 if kind == "missing" else 0.85):
                    old = saved.get(code, {}).get(f)
                    same = f in saved.get(code, {}) and rng.random() < 0.6
                    row[f] = value(f) if not same else rng.sample(old, len(old)) if isinstance(old, list) else old
            tonight.append(row)
    rng.shuffle(tonight)
    print(json.dumps({"saved": saved, "tonight": tonight}))
