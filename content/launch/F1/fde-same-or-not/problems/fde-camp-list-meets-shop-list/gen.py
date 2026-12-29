import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["asha rao", "usha rao", "ravi rao", "imran shaikh", "zo\u00eb d'souza", "lata kale"]
CITIES = ["satara", "karad", "wai"]
print(t)
for _ in range(t):
    m = rng.randint(1, 3 + n // 4)
    phones = ["98" + "".join(rng.choice("0123456789") for _ in range(8)) for _ in range(m)]
    mails = ["%s%d@mail.example" % (rng.choice(["rao", "kale", "eye"]), i) for i in range(m)]
    lost = {"blank": 0.6, "family": 0.15}.get(kind, 0.25)

    def person(i, side):
        def maybe(v):
            return None if rng.random() < lost else v
        ph = phones[0] if kind == "family" and rng.random() < 0.7 else rng.choice(phones)
        if rng.random() < 0.12:
            ph = "97%08d" % rng.randint(0, 99999999)
        return {"id": side + str(i), "phone": maybe(ph), "email": maybe(rng.choice(mails)), "name": maybe(rng.choice(NAMES)), "city": maybe(rng.choice(CITIES))}

    shop = [person(i, "s") for i in rng.sample(range(1, 1000), rng.randint(0, n))]
    patients = [person(i, "c") for i in range(1, rng.randint(1, 5 if n < 50 else 40) + 1)]
    for p in patients:
        if shop and rng.random() < 0.5:
            c = rng.choice(shop)
            for f in rng.sample(["phone", "email", "name", "city"], rng.randint(1, 4)):
                p[f] = c[f]
    print(json.dumps({"patients": patients, "shop": shop}))
