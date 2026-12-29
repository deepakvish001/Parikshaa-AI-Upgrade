import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
Q = ["Where is my bag?", "where is\t my bag?", " WHERE IS MY BAG? ", "What do you pay for a late bag?", "what do you pay\nfor a late bag?", "Where is my bag", "Can I claim for a sitar?"]
print(t)
for _ in range(t):
    fresh = rng.choice([0, 60, 300, 600])
    stale = fresh + rng.choice([0, 60, 600, 3600, 50000])
    at, msgs = rng.randint(0, 1000), []
    qs = rng.sample(Q, rng.randint(1, 3))
    facts = [{}, {"tag": "XK4471", "city": "Leh", "days": 2}, {"tag": "XK4471", "city": "Leh", "days": "2"}, {"tag": "XK4471", "city": "Pune", "days": 2}, {"tag": "XK0090", "city": "Leh", "seen": ["Goa", "Leh"]}, {"tag": "XK0090", "city": "Leh", "seen": ["Leh", "Goa"]}]
    facts = rng.sample(facts, rng.randint(1, 3 if kind != "facts" else 6))
    calm = kind == "times" or rng.random() < 0.6
    for i in range(rng.randint(1, n)):
        f = rng.choice(facts)
        k = list(f)
        rng.shuffle(k)
        m = {"id": i + 1, "at": at, "passenger": rng.choice(["Joseph", "Asha", "Tenzin", "Zo\u00eb"]), "question": rng.choice(qs), "facts": {x: f[x] for x in k}, "lang": "en" if calm else rng.choice(["en", "en", "hi", "ml"]), "prompt": "v7" if calm else rng.choice(["v7", "v7", "v8"]), "model": "large" if calm else rng.choice(["large", "large", "small"])}
        if rng.random() < (0.5 if kind == "down" else 0.25):
            m["down"] = True
        msgs.append(m)
        at += rng.choice([0, 1, 20, 59, 60, 61, fresh, fresh + 1, max(0, stale - fresh), stale, stale + 1]) if rng.random() < 0.7 else rng.randint(0, 200)
        at = min(at, 1000000)
    print(json.dumps({"fresh": fresh, "stale": stale, "msgs": msgs}))
