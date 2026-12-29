import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SAY = ["Your bag {tag} is at {city}.", "{name}, your bag is on flight {flight}.", "We have looked for {days} days. Bag {tag} is not found yet.", "{name}, bag {tag} left {city} on {flight}.", "Your bag will come to {hotel}.", "{pieces} of your bags are still missing.", "Dear {name}, dear {name}, bag {tag} is safe."]
ST = ["found", "loaded", "in_transit", "missing", "at_customs"]
CITY = ["Pune", "Leh", "Jorhat", "Kochi", "Goa"]
print(t)
for _ in range(t):
    rules = []
    for i in range(rng.randint(0, 14 if n > 8 else 6)):
        when = {}
        if rng.random() < 0.8:
            when["status"] = rng.choice(ST) if rng.random() < 0.6 else rng.sample(ST, rng.randint(1, 3))
        if rng.random() < 0.3:
            when["city"] = rng.choice([None, None, rng.choice(CITY), rng.sample(CITY, 2)])
        if rng.random() < 0.25:
            when[rng.choice(["days", "pieces"])] = rng.choice([0, 1, [0, 1, 2], [3, 4], None])
        rules.append({"name": "r%d" % (i + 1), "when": when, "say": rng.choice(SAY)})
    rules.append({"name": "desk", "when": {}, "say": rng.choice(["Please show your tag at the bag desk.", "Our bag desk is open day and night."])})
    bags = []
    for _ in range(rng.randint(1, n)):
        bag = {"status": rng.choice(ST), "tag": "XK%05d" % rng.randint(0, 99999), "city": rng.choice(CITY), "flight": "K%d" % rng.randint(100, 999), "days": rng.choice([0, 0, 1, 2, 3, 5]), "pieces": rng.choice([0, 1, 2]), "hotel": "Hotel " + rng.choice(["Sagar", "Ch\u0101ndni"]), "name": rng.choice(["Asha", "Z\u00f6e", "Imran", "Tenzin"])}
        if kind == "braces" or rng.random() < 0.1:
            bag["name"] = rng.choice(["Raj {tag}", "{city}", "{Asha}", "Lata {days}", "{name}"])
        for f in list(bag):
            x = rng.random()
            if x < (0.25 if kind == "gaps" else 0.1):
                bag[f] = None
            elif x < (0.45 if kind == "gaps" else 0.2):
                del bag[f]
        bags.append(bag)
    print(json.dumps({"rules": rules, "bags": bags}))
