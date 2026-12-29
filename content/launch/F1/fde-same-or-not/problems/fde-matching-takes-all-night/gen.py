import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["asha rao", "ashok rao", "lata kale", "lalita devi", "om", "ravi patil", "ravina shah", "zo\u00eb d'souza", "imran shaikh", "li"]
print(t)
for _ in range(t):
    big = n > 500
    count = n if big else rng.randint(0, n)
    cap = rng.choice([20, 50]) if big else rng.randint(2, 5)
    camp = "0000"
    people = []
    for p in range(max(1, count * 2 // 3)):
        name = rng.choice(NAMES)
        if big:
            name = "".join(rng.choice("aeiklmnrsu") for _ in range(3)) + name
        phone = "98%08d" % rng.randint(0, 99999999) if big or rng.random() < 0.5 else "98765" + rng.choice(["41234", "51234", "49999", "40001"])
        people.append((name, phone, rng.randint(1930, 2019) if big else rng.choice([1950, 1974, 1990])))
    ids = rng.sample(range(1, 99999), count)
    records = []
    for i in ids:
        k = rng.randrange(len(people))
        name, phone, born = people[k]
        r = rng.random()
        if r < (0.6 if kind == "camp" else 0.1):
            phone = "912345" + camp
        elif r < (0.75 if kind == "missing" else 0.2):
            phone = None
        if rng.random() < (0.5 if kind == "missing" else 0.15):
            born = None
        if rng.random() < 0.15:
            name = name[:2] + name[3:] if len(name) > 4 else name
        records.append({"id": i, "name": name, "phone": phone, "born": born, "person": k + 1})
    print(json.dumps({"cap": cap, "records": records}))
