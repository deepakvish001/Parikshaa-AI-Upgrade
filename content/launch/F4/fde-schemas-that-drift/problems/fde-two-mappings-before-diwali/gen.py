import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = ["metal", "size", "stones", "making", "finish", "tray", "stone", "design", "clasp", "colour", "box", "lot", "polish"]
COLS = ["Metal", "Mtl", "Size", "Stones", "Making", "Finish", "Tray", "Remark"]
SWAPS = [{"YG": "gold", "yg": "gold"}, {"-": ""}, {"NA": "", "-": ""}, {"": "0"}, {"free": "0"}, {"nil": "0", "NIL": "0"}]
CELLS = ["12", " 12", "0", "00", "007", "", " ", None, "-", "NA", "free", "nil", "NIL", "yg", "YG", "gold", "matt", "4.5", "१२"]


def rule():
    steps = [rng.choice(["trim", "upper", {"swap": rng.choice(SWAPS)}]) for _ in range(rng.randint(0, 3))]
    if rng.random() < (0.7 if kind == "numbers" else 0.35):
        steps.append("whole")
    return {"from": rng.choice(COLS), "steps": steps}


def edit(r):
    r = json.loads(json.dumps(r))
    x = rng.random()
    body = [s for s in r["steps"] if s != "whole"]
    tail = [s for s in r["steps"] if s == "whole"]
    if x < 0.2:
        r["from"] = rng.choice(COLS)
    elif x < 0.4 and len(body) < 4:
        body.insert(rng.randint(0, len(body)), "trim")
    elif x < 0.55 and len(body) < 4:
        body.insert(rng.randint(0, len(body)), {"swap": rng.choice(SWAPS)})
    elif x < 0.7 and body:
        body.pop(rng.randrange(len(body)))
    elif x < 0.85:
        rng.shuffle(body)
    else:
        tail = [] if tail else ["whole"]
    r["steps"] = body + tail
    return r


print(t)
for _ in range(t):
    fields = rng.sample(FIELDS, rng.randint(0, min(n, 12)))
    old = {f: rule() for f in fields}
    new = {}
    for f in fields:
        r = rng.random()
        if r < 0.12:
            continue
        new[f] = old[f] if r < 0.35 else edit(old[f])
    for f in FIELDS:
        if f not in old and rng.random() < 0.12:
            new[f] = rule()
    keys = list(new)
    rng.shuffle(keys)
    pool = rng.sample(CELLS, 4) if kind == "few" else CELLS
    rows = [{c: rng.choice(pool) for c in COLS if rng.random() < 0.85} for _ in range(rng.randint(0, 4 * n if kind == "long" else n + 2))]
    print(json.dumps({"old": old, "new": {k: new[k] for k in keys}, "rows": rows[:60]}))
