import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["pan_form", "wages", "rude", "medicine", "claims", "money", "rivals", "links", "night", "caf\u00e9"]
vocab = ["salary", "bonus", "tablet", "dose", "fund", "\u20b9", "naukri", "boss", "gold", "loan"]
levels = ["off", "warn", "stop"]
def some(k):
    return rng.sample(vocab, rng.randint(0, k))
print(t)
for _ in range(t):
    picked = rng.sample(names, rng.randint(1, 3 if kind != "wide" else 10))
    base = {}
    for r in picked:
        locked = rng.random() < (0.85 if kind == "locked" else 0.4)
        base[r] = {"level": rng.choice(levels), "locked": locked, "words": some(4)}
    customers = []
    for _ in range(rng.randint(1, 3 if kind != "shared" else 6)):
        layers = []
        for k in range(rng.randint(0, n)):
            rules = {}
            for r in rng.sample(names, rng.randint(0, 2)) + rng.sample(picked, rng.randint(1, len(picked))):
                wish = {}
                if rng.random() < 0.7:
                    wish["level"] = rng.choice(levels + [None, None])
                if rng.random() < 0.5:
                    wish["drop"] = some(3)
                if rng.random() < 0.5:
                    wish["add"] = some(3)
                rules[r] = wish
            layers.append({"name": ["plan", "company", "site", "shift", "team"][k], "rules": rules})
        customers.append(layers)
    print(json.dumps({"base": base, "customers": customers}))
