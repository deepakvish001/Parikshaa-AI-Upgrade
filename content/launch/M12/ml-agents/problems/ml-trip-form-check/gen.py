import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, most, kind = A[0], A[1], A[2], A[3]
WORDS = ["sleeper", "chair", "Sleeper", "window", "aisle", "", "veg", "jain", "3"]
out = [str(t)]


def value(ty, box):
    if ty == "int":
        near = [x for x in (box["low"], box["high"]) if isinstance(x, int)]
        return rng.choice(near) + rng.choice([-1, 0, 0, 1]) if near and rng.random() < 0.7 else rng.randint(-9, 9)
    if ty == "number":
        near = [x for x in (box["low"], box["high"]) if x is not None]
        return rng.choice(near) + rng.choice([-0.5, 0, 0, 0.5]) if near and rng.random() < 0.7 else rng.randint(-20, 20) / 4
    if ty == "text":
        return rng.choice(box["words"]) if box["words"] and rng.random() < 0.6 else rng.choice(WORDS)
    if ty == "flag":
        return rng.random() < 0.5
    return None


for _ in range(t):
    b = most if kind == "full" else rng.randint(1, most)
    form = []
    for i in range(b):
        ty = rng.choice(["int", "number", "text", "flag"])
        box = {"name": "box%d" % i, "type": ty, "must": rng.random() < 0.6, "low": None, "high": None, "words": None}
        if ty in ("int", "number"):
            lo = rng.randint(-5, 5)
            box["low"] = lo if rng.random() < 0.7 else None
            box["high"] = lo + rng.randint(0, 6) if rng.random() < 0.7 else None
        if ty == "text" and rng.random() < 0.7:
            box["words"] = rng.sample(WORDS, rng.randint(1, 4))
        form.append(box)
    items = []
    for box in form:
        if rng.random() < (0.5 if kind == "holes" else 0.15):
            continue
        ty = box["type"]
        if rng.random() < (0.6 if kind == "types" else 0.1):
            ty = rng.choice(["int", "number", "text", "flag", "none"])
        items.append((box["name"], value(ty, box)))
    for j in range(rng.randint(0, 3) if kind != "full" else b):
        items.append(("extra%d" % j, rng.choice([1, "veg", None, True])))
    rng.shuffle(items)
    out += [json.dumps(form), json.dumps(dict(items))]
print("\n".join(out))
