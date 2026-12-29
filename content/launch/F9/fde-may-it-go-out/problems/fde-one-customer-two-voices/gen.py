import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import hashlib
seed, t, n, kind = A[0], A[1], A[2], A[3]


def number(release, cid):
    return int(hashlib.sha256((release + ":" + cid).encode()).hexdigest()[:8], 16) % 10000


def spelt(cid):
    return rng.choice([cid, cid, cid.lower(), " " + cid, cid + " ", " " + cid.lower() + " "])


print(t)
for _ in range(t):
    release = rng.choice(["sorter-2", "sorter-2b", "reply-%d" % rng.randint(3, 99), "v2 धीमा"])
    people = ["C-%d" % rng.randint(1000, 9999) for _ in range(max(2, n // 4))]
    lists = {"always_new": [], "always_old": []}
    for p in people:
        x = rng.random()
        if x < 0.2:
            lists["always_new"].append(spelt(p))
        elif x < 0.35:
            lists["always_old"].append(spelt(p))
        elif x < 0.42:
            lists["always_new"].append(spelt(p))
            lists["always_old"].append(spelt(p))
    lists = {k: v[:20] for k, v in lists.items()}
    shares = sorted(rng.choice([0, 100, 500, 1000, 1500, 2000, 5000, 8000, 10000]) for _ in range(3))
    messages = []
    size = n if kind == "big" else rng.randint(1, n)
    for i in range(size):
        who = rng.choice(people)
        share = shares[min(2, 3 * i // size)]
        if kind == "line":
            share = min(10000, max(0, number(release, who) + rng.choice([-1, 0, 0, 1])))
        messages.append({"id": "M-%d" % (800 + i), "customer": None if rng.random() < 0.05 else spelt(who), "share": share})
    print(json.dumps({"plan": {"release": release, **lists}, "messages": messages}, ensure_ascii=False))
