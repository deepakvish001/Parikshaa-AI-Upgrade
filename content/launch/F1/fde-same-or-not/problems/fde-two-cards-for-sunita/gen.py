import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Sunita Devi", "S. Devi", "Sunita", "Sunita D.", "Sunita  Devi Patil", "Sunit\u00e1 Devi", "Smt Sunita"]
print(t)


def day():
    if kind == "equal":
        return rng.choice(["2026-03-14", "2026-03-15"])
    return "%d-%02d-%02d" % (rng.randint(2019, 2026), rng.randint(1, 12), rng.randint(1, 28))


for _ in range(t):
    copies = []
    count = rng.randint(1, n)
    blank = 0.55 if kind == "blank" else 0.25
    ids = rng.sample(range(100, 1000), count)
    for i in range(count):
        def maybe(v):
            return rng.choice([None, "", " "]) if rng.random() < blank else v
        name = maybe(rng.choice(NAMES))
        if name and rng.random() < 0.35:
            name = " " * rng.randint(0, 3) + name + " " * rng.randint(0, 8)
        phone = maybe("98" + "".join(rng.choice("0123456789") for _ in range(8)))
        email = maybe("sunita%d@mail.example" % rng.randint(1, 99))
        if email and rng.random() < 0.2:
            email = " " + email
        copies.append({"id": rng.choice(["shop-", "camp-"]) + str(ids[i]), "updated": None if rng.random() < 0.2 else day(), "name": name, "phone": phone, "email": email, "since": None if rng.random() < 0.3 else day(), "may_message": rng.choice([True, True, None, False] if kind != "blank" else [True, None, None])})
    print(json.dumps({"copies": copies}).replace("  ", " \\u0020"))
