import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
tools = ["bill.show", "bill.refund", "bill.split", "billing.export", "room.status", "room.move", "roomservice.order", "spa.slots", "spa.book", "guest.find", "taxi", "bill", "Bill.show", "room.key.make"]
every = ["desk", "money", "keys"]
hotels = ["hill", "city", "lake"]
entries = tools + ["bill.*", "room.*", "spa.*", "guest.*", "*", "gym.*", "gym.open", "bill.*", "*"]
for _ in range(t):
    names = rng.sample(tools, rng.randint(4, len(tools)))
    catalog = [{"name": x, "needs": rng.sample(every, rng.choice([0, 1, 1, 2]))} for x in names]
    steps = []
    now = {}
    for _ in range(rng.randint(1, n)):
        p = rng.random()
        h = rng.choice(hotels if kind != "switch" else hotels[:1])
        rights = rng.sample(every, rng.randint(0, 3)) if rng.random() < 0.5 else every[:]
        if p < (0.45 if kind == "switch" else 0.3) or not steps and rng.random() < 0.8:
            on = rng.sample(["*", "bill.*", "room.*"], rng.randint(1, 2)) + rng.sample(entries, rng.randint(0, 3)) if rng.random() < 0.8 else rng.sample(entries, rng.randint(0, 4))
            off = rng.sample([x for x in entries if x != "*"], rng.randint(0, 3 if kind != "groups" else 5))
            now[h] = 1
            steps.append(["change", h, on, off])
        elif p < 0.6:
            steps.append(["offer", h, rights])
        else:
            steps.append(["call", h, rights, rng.choice(names if rng.random() < 0.85 else tools + ["gym.open", "*", "bill.*", ""])])
    print(json.dumps({"catalog": catalog, "steps": steps}))
