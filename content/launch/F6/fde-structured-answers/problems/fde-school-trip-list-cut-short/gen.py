import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha Rao", "Imran Khan", "Zoë Dias", "मीरा जोशी", "Leela \"Lee\" Iyer", "Om", "Dev {VIII B}", "Tara ]"]
NOTES = ["no nuts", "seat 4]", "}", "{", "back\\slash", "say \"hi\"", "[]}", "", "\"travellers\": ["]


def traveller(i):
    x = {"ref": "T%d" % (i + 1), "name": rng.choice(NAMES)}
    if rng.random() < 0.6:
        x["age"] = rng.randint(5, 17)
    if rng.random() < 0.5:
        x["meal"] = {"kind": rng.choice(["veg", "jain"]), "note": rng.choice(NOTES)}
        if rng.random() < 0.3:
            x["meal"]["days"] = [{"day": d} for d in range(rng.randint(0, 2))]
    if rng.random() < 0.3:
        x["note"] = rng.choice(NOTES) * rng.choice([1, 1, 1, 6])
    if rng.random() < 0.5:
        x = dict(rng.sample(list(x.items()), len(x)))
    return x


print(t)
for _ in range(t):
    people = [traveller(i) for i in range(rng.randint(0, n))]
    before = rng.choice([{}, {}, {"school": "Hill \"School\" [A]"}, {"trip": {"to": "Goa", "days": [1, 2]}, "ok": True}])
    after = rng.choice([{}, {}, {"count": len(people)}, {"bus": {"seats": 40}, "note": "}]"}])
    style = rng.choice(["tight", "spaced", "lines"])
    look = {"tight": {"separators": (",", ":")}, "spaced": {}, "lines": {"indent": 1}}[style]
    size = len(json.dumps({**before, "travellers": people, **after}, ensure_ascii=False, **look))
    sizes = [len(json.dumps(p, ensure_ascii=False, **look)) for p in people] or [1]
    head = len(json.dumps(before, ensure_ascii=False)) + 20
    repeats = rng.randint(1, 3) if kind == "again" else rng.choice([0, 0, 0, 1])
    if kind == "small":
        room = head + rng.randint(min(sizes), max(sizes) + 30)
    elif kind == "edge":
        room = max(0, size - rng.randint(0, 6))
    else:
        room = rng.choice([head + max(sizes) * (repeats + rng.randint(1, 4)), rng.randint(0, size + 10)])
    print(json.dumps({"travellers": people, "room": min(room, 20000), "style": style, "repeats": repeats, "before": before, "after": after}, ensure_ascii=False).replace("  ", " \\u0020"))
