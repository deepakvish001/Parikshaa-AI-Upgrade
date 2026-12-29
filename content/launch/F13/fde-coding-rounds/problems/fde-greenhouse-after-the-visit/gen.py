import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["fan", "heat", "water_at", "night_min", "mode", "vent", "lamp", "note", "radio_password"]


def value():
    return rng.choice([0, 1, True, False, None, 20, "20", "", "auto", [6, 18], [18, 6], [], "höher", rng.randint(-5, 40)])


def settings(k):
    return {x: value() for x in rng.sample(NAMES, rng.randint(0, min(k, len(NAMES))))}


def touched(d):
    out = {}
    for k, v in d.items():
        r = rng.random()
        if k == "id" or kind == "order" or r < 0.55:
            out[k] = v
        elif r < 0.85:
            out[k] = {0: False, 1: True}.get(v, value()) if type(v) is int else {True: 1, False: 0}[v] if type(v) is bool and rng.random() < 0.5 else value()
    if kind != "order":
        for k in NAMES:
            if k not in out and rng.random() < 0.08:
                out[k] = value()
    return out


print(t)
for _ in range(t):
    ids = ["Z%d" % i for i in rng.sample(range(1, 41), rng.randint(0, n))]
    before = {"common": settings(6), "zones": [{"id": i, **settings(5)} for i in ids]}
    zones = [touched(z) for z in before["zones"] if kind == "order" or rng.random() < 0.88]
    if kind != "order" and rng.random() < 0.4:
        zones.append({"id": "Z%d" % rng.randint(41, 45), **settings(3)})
    if rng.random() < 0.7:
        rng.shuffle(zones)
    after = {"common": touched(before["common"]), "zones": zones}
    hidden = rng.sample(NAMES, rng.randint(0, 2)) + ["radio_password"] if kind != "open" else []
    print(json.dumps({"before": before, "after": after, "hidden": sorted(set(hidden))}))
