import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = {"name": "person", "phone": "person", "hb": "health", "sugar": "health", "remark": "health", "centre": "open", "slot": "open", "bill": "money"}
NEW = ["photo", "blood_group", "ward"]
WORLD = ["IN", "SG", "IE", "US", "AE"]
print(t)
for _ in range(t):
    home = "IN" if rng.random() < 0.85 else "SG"
    allowed = {"open": ["*"], "person": sorted(set([home] + rng.sample(WORLD, rng.randint(0, 2)))),
               "health": [home] if rng.random() < 0.7 else sorted(set([home, rng.choice(WORLD)])),
               "money": rng.choice([["*"], [home], ["IN", "SG"], []])}
    pool = list(FIELDS)
    if kind == "open":
        pool = ["centre", "slot"]
    fields = rng.sample(pool, rng.randint(1, min(len(pool), 4)))
    if rng.random() < (0.6 if kind == "newfield" else 0.12):
        if kind == "newfield":
            fields = rng.sample(["centre", "slot", "phone"], rng.randint(0, 2))
        fields += rng.sample(NEW, rng.randint(1, 2))
    services = []
    for i in range(rng.randint(0 if n < 6 else 3, n)):
        s = {"name": "service-" + str(i + 1), "price": rng.choice([10, 12, 12, 15, 15, 20, rng.randint(1, 10000)])}
        near = rng.random() < 0.6
        for part, most in (("stores", 2), ("backups", 2), ("support", 2)):
            if rng.random() < (0.3 if kind == "silent" else 0.07):
                continue
            s[part] = rng.sample([home] if near and rng.random() < 0.85 else WORLD, 1 if near else rng.randint(1, most)) if part == "stores" or rng.random() < 0.7 else []
        services.append(s)
    rng.shuffle(services)
    print(json.dumps({"fields": fields, "services": services, "kinds": FIELDS, "allowed": allowed, "home": home}))
