import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["from", "to", "grade", "wagons", "day", "note", "cover", "rake", "status", "kg", "siding", "priority"]
WORDS = ["OPEN", "COVERED", "FLAT", "TANK", "HELD", "MOVING", "DIVERTED", "ARRIVED"]


def field():
    k = rng.choice(["word", "word", "text", "whole", "yesno"] if kind != "words" else ["word"])
    f = {"type": k, "must": rng.random() < 0.5}
    if k == "word":
        f["words"] = rng.sample(WORDS, rng.randint(1, 4))
    return f


def changed(f):
    f = json.loads(json.dumps(f))
    way = rng.choice({"mix": ["type", "must", "words", "words", "order", "many"], "words": ["words", "order", "words"], "must": ["must"], "same": ["order"]}[kind])
    if way in ("must", "many"):
        f["must"] = not f["must"]
    if way in ("type", "many"):
        g = field()
        g["must"] = f["must"]
        f = g
    if way == "order" and f["type"] == "word":
        rng.shuffle(f["words"])
    if way == "words" and f["type"] == "word":
        left = [w for w in f["words"] if rng.random() < 0.7]
        more = [w for w in WORDS if w not in f["words"] and rng.random() < 0.2]
        f["words"] = (left + more) or [rng.choice(WORDS)]
        rng.shuffle(f["words"])
    return f


print(t)
for _ in range(t):
    old, new, uses = {}, {}, {}
    for side in ("request", "answer"):
        names = rng.sample(NAMES, rng.randint(0, n))
        old[side] = {x: field() for x in names}
        new[side] = {}
        for x in names:
            if rng.random() < 0.12 and kind != "same":
                continue
            new[side][x] = changed(old[side][x]) if rng.random() < 0.6 else old[side][x]
        if kind != "same":
            for x in NAMES:
                if x not in names and len(new[side]) < 12 and rng.random() < 0.15:
                    new[side][x] = field()
        uses[side] = [x for x in names if side == "request" and old[side][x]["must"] or rng.random() < 0.5]
    print(json.dumps({"old": old, "new": new, "uses": uses}))
