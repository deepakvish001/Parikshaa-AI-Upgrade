import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
VALUES = {
    "name": ["Balu Yadav", "José D’Souza", "Gurpreet", "Ram"],
    "licence": ["HMV", "LMV", "TRANS", "hmv"],
    "years": [0, 1, 5, 12, "5"],
    "accidents": [0, 0, 1, 2, False],
    "night_shift": [True, False, 1, 0, "yes"],
    "city": ["Pune", "Nashik", "Ujjain"],
    "badge": [101, 102, "101"],
    "phone": ["9000000001", 9000000001],
}
print(t)
for _ in range(t):
    names = list(VALUES)
    rng.shuffle(names)
    fields = names[: rng.randint(1, 8)]
    if kind in ("zero", "types") and "accidents" not in fields:
        fields[0] = "accidents" if "accidents" not in fields else fields[0]
    resumes = []
    for _ in range(n if kind == "full" else rng.randint(0, n)):
        key, read = {}, {}
        for f in names:
            pool = VALUES[f]
            if kind == "zero" and rng.random() < 0.5:
                pool = [v for v in pool if v in (0, False)] or pool
            r = rng.random()
            if r < 0.75:
                key[f] = rng.choice(pool)
            elif r < 0.9:
                key[f] = rng.choice([None, ""])
            r = rng.random()
            if kind == "types" and f in key and key[f] in (0, 1) and key[f] is not None and r < 0.6:
                read[f] = rng.choice([bool(key[f]), int(key[f]), str(key[f])])
            elif r < (0.35 if kind == "tie" else 0.6) and f in key:
                read[f] = key[f]
            elif r < 0.8:
                read[f] = rng.choice(pool)
            elif r < 0.92:
                read[f] = rng.choice([None, ""])
        resumes.append({"key": key, "read": None if rng.random() < (0.4 if kind == "gaveup" else 0.08) else read})
    print(json.dumps({"fields": fields, "resumes": resumes}))
