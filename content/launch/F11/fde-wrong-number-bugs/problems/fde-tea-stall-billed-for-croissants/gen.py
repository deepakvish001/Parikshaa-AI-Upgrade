import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["Tea stall", "Hotel Himgiri", "Office canteen", "School gate", "Café Nilgiri"]
prices = {"crate deposit": 20000, "delivery": 5000, "bun": 800, "croissant": 3000, "bread": 4500, "rusk": 7500, "khari": 9900}
print(t)
for _ in range(t):
    first = rng.sample(["crate deposit", "delivery", "bread"], rng.randint(0 if kind == "mix" else 1, 3))
    welcome = [[i, rng.randint(1, 3), prices[i]] for i in first]
    events, ready = [], []
    for _ in range(rng.randint(1, n)):
        x = rng.random()
        if not ready or (len(ready) < len(names) and x < 0.2):
            ready.append(names[len(ready)])
            events.append(["open", ready[-1]])
            continue
        who = rng.choice(ready)
        x = rng.random()
        if x < 0.12:
            events.append(["bill", who])
        elif x < 0.25:
            events.append(["pay", who, rng.randint(1, 60000)])
        elif x < (0.8 if kind == "change" else 0.45):
            events.append(["change", who, rng.choice(first + ["bun", "rusk"] if kind == "change" else list(prices)), rng.choice([0, 0, 1, 2, 5, 40])])
        else:
            item = rng.choice(list(prices)) if kind != "same" else rng.choice(first + ["bun"])
            events.append(["add", who, item, rng.randint(1, 40), prices[item]])
    print(json.dumps({"welcome": welcome, "events": events}))
