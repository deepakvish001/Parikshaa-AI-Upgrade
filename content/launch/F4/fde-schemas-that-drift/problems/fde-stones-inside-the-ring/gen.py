import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PLAIN = [12, 4500, "ruby", "RN-7", "नग", True, False, 0, "", "gold"]


def maybe_list(make, most):
    """A list, or the thing alone, or nothing: as the new software does it."""
    r = rng.random()
    if r < 0.12:
        return None
    if r < 0.2:
        return []
    if r < (0.65 if kind == "single" else 0.4):
        return make()
    return [make() for _ in range(rng.randint(1, most))]


def paper():
    p = {"no": "C%d" % rng.randint(1, 99)}
    if rng.random() < 0.4:
        p["seen"] = maybe_list(lambda: rng.choice(["Asha", "Imran", "Lobo"]), 2)
    return p if rng.random() < 0.8 else rng.choice([{}, {"by": {"lab": "L1", "desk": {"no": rng.randint(1, 5)}}}])


def stone():
    r = rng.random()
    if r < 0.12:
        return rng.choice(["ruby", "pearl"])
    if r < 0.18:
        return {}
    s = {"kind": rng.choice(["ruby", "pearl", "opal"]), "mg": rng.choice([120, 0, 95, None])}
    if rng.random() < (0.8 if kind == "deep" else 0.35):
        s["papers"] = maybe_list(paper, 3)
    if rng.random() < 0.3:
        s["cut"] = {"shape": rng.choice(["round", "oval"]), "faces": rng.choice([57, None])}
    return s


def box():
    b = {"length": rng.randint(4, 9)}
    if rng.random() < 0.5:
        b["tags"] = maybe_list(lambda: rng.choice(["gift", "red", 7]), 3)
    if rng.random() < 0.3:
        b["lid"] = rng.choice([{"colour": "red"}, {}, None, {"lock": {"key": rng.randint(1, 4)}}])
    return b


print(t)
for _ in range(t):
    records = []
    for i in range(rng.randint(0, n)):
        r = {"id": rng.choice(["R-", "B-"]) + str(100 + i)}
        for f, make in rng.sample([("stones", lambda: maybe_list(stone, 5)), ("box", lambda: rng.choice([box(), box(), {}, None])), ("metal", lambda: rng.choice(["gold", "silver", None])), ("size", lambda: rng.choice(PLAIN)), ("photos", lambda: maybe_list(lambda: rng.choice(["p1", "p2"]), 3) if kind != "flat" else rng.choice(["p1", None])), ("note", lambda: rng.choice(["", {"by": "Asha"}, None]))], rng.randint(1, 6)):
            if kind == "flat" and f in ("stones",):
                continue
            r[f] = make()
        records.append(r)
    print(json.dumps({"name": rng.choice(["rings", "bangles", "pieces"]), "records": records}))
