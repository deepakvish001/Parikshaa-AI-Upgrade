import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["Hindi", "Nepali", "English", "Konkani", "Ladakhi", "Français", "Tamil"]
PLACES = ["Hotel Sagar", "Lotus Inn", "Hill View", "Hôtel Lac"]


def item(rec):
    if not rec:
        return rng.choice(WORDS)
    r = {"at": rng.choice(PLACES[: 2 if kind == "twice" else 4]), "from": rng.randint(2018, 2019 if kind == "twice" else 2021)}
    if rng.random() < 0.2:
        r["post"] = rng.choice(["cook", "waiter"])
    return r


def turned(x):
    if isinstance(x, dict) and rng.random() < 0.6:
        ks = list(x)
        rng.shuffle(ks)
        return {k: x[k] for k in ks}
    return x


print(t)
for _ in range(t):
    names = rng.sample(["languages", "jobs", "cities", "courses", "posts", "duties"], rng.randint(1, 6))
    kinds = {f: rng.choice(["set", "bag", "list"] if kind != "twice" else ["bag", "set", "bag"]) for f in names}
    recs = {f: rng.random() < 0.5 for f in names}
    resumes = []
    for i in rng.sample(range(1, 10000), 40 if kind == "full" else rng.randint(0, n)):
        key, read = {}, {}
        for f in names:
            a = [item(recs[f]) for _ in range(rng.randint(0, 30 if kind == "full" else 5))]
            b = [turned(x) for x in a]
            r = rng.random()
            if r < 0.4:
                rng.shuffle(b)
            elif r < 0.55 and b:
                b.append(turned(rng.choice(b)))
                rng.shuffle(b)
            elif r < 0.75 and len(b) > 1:
                b[rng.randrange(len(b))] = turned(rng.choice(b))
                rng.shuffle(b)
            elif r < 0.85 and b:
                b.pop(rng.randrange(len(b)))
            b = b[:30]
            if a or rng.random() < 0.4:
                key[f] = a
            elif rng.random() < 0.5:
                key[f] = None
            if b or rng.random() < 0.4:
                read[f] = b
            elif rng.random() < 0.5:
                read[f] = None
        resumes.append({"id": i, "key": key, "read": read})
    print(json.dumps({"kinds": kinds, "resumes": resumes}))
