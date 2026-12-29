import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FACTS = {"seats": [0, 250, 600, 1500], "parking": [True, False, "40 cars", 0], "outside food": [True, False, "sweets only"], "music till": ["22:00", "23:30", False],
         "advance percent": [0, 25, 50], "rooms": [0, 6, 14], "generator": [True, False], "check-in": ["06:00", "after 10:00"], "decorator": ["own only", True, "any, with a permit"],
         "fireworks": [False, "ask the police first"], "lift": [True, False], "refund days": [0, 15, 60]}
HALLS = ["Kalyan Mahal", "Shehnai Garden", "Lotus Lawn", "Café Zoya Terrace", "मंगल भवन", "St. Anne's Hall", "Mandap 7"]
print(t)


def facts(share):
    out = {}
    for f in FACTS:
        if rng.random() < share:
            out[f] = None if rng.random() < (0.45 if kind == "none" else 0.1) else rng.choice(FACTS[f])
    return out


for _ in range(t):
    halls = {}
    for i in range(rng.randint(1, n)):
        own = {"name": rng.choice(HALLS)}
        own.update(facts(0.5))
        if rng.random() < 0.3:
            own["lowest price"] = rng.randint(20, 90) * 1000
        halls["h" + str(rng.randint(1, 99))] = own
    ids = list(halls)
    who = rng.choice(ids)
    if rng.random() < (0.4 if kind == "stranger" else 0.05):
        who = "h" + str(rng.randint(100, 120))
    order = rng.sample(list(FACTS), rng.randint(0, len(FACTS)))
    usual = {} if kind == "bare" else facts(0.7)
    print(json.dumps({"hall_id": who, "halls": halls, "usual": usual, "order": order}, ensure_ascii=False))
