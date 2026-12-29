import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PEOPLE = ["meera", "rohan", "farida", "zoë", "vikram", "kavita"]
WORDS = ["appeals", "litigation", "interns", "tax", "bank-desk", "court", "office", "nagpur", "seniors", "property"]
print(t)
for _ in range(t):
    names = ["@" + (WORDS[i] if i < len(WORDS) else "%s-%d" % (WORDS[i % 10], i // 10)) for i in range(max(n, 1))]
    rng.shuffle(names)
    groups = {}
    for i, g in enumerate(names):
        members = rng.sample(PEOPLE, rng.randint(0, 2)) if kind != "deep" else []
        if kind == "deep":
            members += [names[i - 1]] if i else [rng.choice(PEOPLE)]
            if rng.random() < 0.3:
                members.append(rng.choice(names))
        elif kind == "circle":
            members += rng.sample(names, min(len(names), rng.randint(1, 3)))
        else:
            members += rng.sample(names[:i], min(i, rng.randint(0, 3)))
        if rng.random() < 0.1:
            members.append("@closed-in-2019")
        rng.shuffle(members)
        groups[g] = list(dict.fromkeys(members))
    if rng.random() < 0.1:
        groups.pop(names[0])
    asks = []
    for _ in range(20 if kind == "deep" else rng.randint(1, 5)):
        pool = names + PEOPLE + ["@closed-in-2019"]
        far = names[-3:] if kind == "deep" else pool
        asks.append({"person": rng.choice(PEOPLE), "readers": rng.sample(pool, min(len(pool), rng.randint(0, 3))) + rng.sample(far, rng.randint(0, 1)), "walls": rng.sample(far, 1) if rng.random() < 0.35 else []})
    print(json.dumps({"groups": groups, "asks": asks}, ensure_ascii=False))
