import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["kind", "class", "from", "to", "travellers", "children", "nights", "refundable", "meal", "budget", "contact", "wheelchair"]
ALLOWED = {"kind": ["flight", "train", "hotel", "bus"], "class": ["economy", "business"], "meal": ["veg", "non-veg", "jain"]}
WHOLE = {"travellers", "children", "nights", "budget"}
TEXTS = ["Goa", "Leh", "Zoë Fernandes", "आशा", "cheap", "Economy", "economy", "flight", "veg", " ", "", "2", "two", "true"]


def any_value():
    return rng.choice([None, True, False, 0, 1, 2, 2.0, 2.5, -1, 9, 10, "2", "nine", " ", "", [], ["veg"], {}, {"n": 2}])


print(t)
for _ in range(t):
    fields = []
    for name in rng.sample(NAMES, rng.randint(1, min(n, len(NAMES)))):
        f = {"name": name, "required": rng.random() < 0.6}
        if name in WHOLE:
            f["type"] = "whole"
            lo = rng.choice([0, 0, 1])
            hi = lo + rng.randint(0, 9)
            if rng.random() < 0.85:
                f["min"] = lo
            if rng.random() < 0.85:
                f["max"] = hi
        elif name in ("refundable", "wheelchair"):
            f["type"] = "yesno"
        else:
            f["type"] = "text"
            if name in ALLOWED and rng.random() < 0.9:
                f["allowed"] = ALLOWED[name]
        fields.append(f)
    request = {}
    for f in fields:
        x = rng.random()
        if x < 0.12:
            continue
        if kind == "types" and x < 0.7 or x < 0.25:
            request[f["name"]] = any_value()
        elif f["type"] == "whole":
            lo, hi = f.get("min", 0), f.get("max", 9)
            request[f["name"]] = rng.choice([lo, hi, lo - 1, hi + 1] if kind == "limits" else [lo, hi, rng.randint(-1, 12)])
        elif f["type"] == "yesno":
            request[f["name"]] = rng.random() < 0.5
        else:
            request[f["name"]] = rng.choice(f.get("allowed", TEXTS) + ([] if rng.random() < 0.5 else TEXTS))
    for extra in rng.sample(["Kind", "note", "price", "id", "To", "confidence"], rng.randint(0, 3 if kind == "extra" else 1)):
        request[extra] = any_value()
    keys = list(request)
    rng.shuffle(keys)
    print(json.dumps({"request": {k: request[k] for k in keys}, "fields": fields}, ensure_ascii=False).replace("  ", " \\u0020"))
