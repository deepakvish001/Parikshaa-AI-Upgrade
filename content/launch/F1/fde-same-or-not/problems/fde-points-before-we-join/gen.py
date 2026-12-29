import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
VALUES = {"name": ["asha rao", "usha rao", "ravi rao", "zo\u00eb d'souza", "imran shaikh", "lata kale"], "born": [1950, 1951, 1974, 1990], "city": ["satara", "karad", "wai"], "email": ["a@mail.example", "b@mail.example", "c@mail.example"], "sex": ["f", "m"]}
print(t)
for _ in range(t):
    phones = ["98" + "".join(rng.choice("0123456789") for _ in range(8)) for _ in range(rng.randint(1, 3 + n // 5))]
    fields = ["phone", "name"] + rng.sample(["born", "city", "email", "sex"], rng.randint(0, 4))
    lost = 0.5 if kind == "gaps" else 0.15

    def person(i, side):
        row = {"id": side + str(i)}
        for f in fields:
            v = rng.choice(phones) if f == "phone" else rng.choice(VALUES[f])
            if f == "phone" and kind == "shared" and rng.random() < 0.6:
                v = phones[0]
            row[f] = None if rng.random() < lost else v
        return row

    shop = [person(i, "s") for i in rng.sample(range(1, 1000), rng.randint(1, n))]
    patients = [person(i, "c") for i in range(1, rng.randint(1, 4 if n < 50 else 20) + 1)]
    for p in patients:
        if rng.random() < 0.7:
            c = rng.choice(shop)
            for f in rng.sample(fields, rng.randint(1, len(fields))):
                p[f] = c[f]
    if len(shop) > 1 and (kind == "twins" or rng.random() < 0.3):
        a, b = rng.sample(shop, 2)
        for f in fields:
            if rng.random() < 0.85:
                b[f] = a[f]
        for f in fields:
            patients[0][f] = a[f]
    points = {f: [rng.choice([10, 20, 30, 40, 50]), rng.choice([0, -5, -10, -20, -30])] for f in fields}
    top = sum(p[0] for p in points.values())
    same = rng.choice([max(1, top - 10 * k) for k in range(0, 5)])
    ask = max(1, same - 10 * rng.randint(0, 4))
    print(json.dumps({"patients": patients, "shop": shop, "rules": {"points": points, "common": rng.randint(1, 3 if n < 50 else 30), "same_at": same, "ask_at": ask}}))
