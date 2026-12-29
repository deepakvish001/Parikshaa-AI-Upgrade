import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
MODELS = ["TR-20", "TR-40", "TR 20"]
PATHS = [[], ["Seal"], ["Seal", "Kit"], ["Seal Kit"], ["Kit"], ["Oil"], ["Oil", "Fill"], ["तेल"]]
TEXTS = ["Fill to the red line.", "Kit Fill to the red line.", "Switch off first.", "Turn it by hand.", "Heat to 80 °C.", "Heat to 60 °C.", "Do not run it dry.", "", "Use kit 4.", "use kit 4."]


def one(page):
    few = kind in ("copies", "glue")
    model = rng.choice(MODELS[:1] if few else MODELS)
    path = rng.choice(PATHS[1:5] if few else PATHS)
    text = rng.choice(TEXTS[:3] if few else TEXTS)
    if n > 30:
        text = (text + " Step %d." % rng.randint(1, 60)).strip()
    if kind == "glue":
        model, path, text = rng.choice([("TR", ["20", "Seal"], "Kit 4"), ("TR 20", ["Seal"], "Kit 4"), ("TR 20", ["Seal", "Kit"], "4"), ("TR 20", ["Seal", "Kit 4"], ""), ("TR 20", [], "Seal Kit 4"), ("TR 20", ["Seal Kit"], "4"), ("TR 20", ["Kit", "Seal"], "4")])
    return {"model": model, "path": path, "page": page, "text": text}


def spaced(text):
    out = text.replace(" ", rng.choice(["\t", "\n", " \t", " \n "]), rng.randint(1, 3))
    return rng.choice(["", " ", "\n"]) + out + rng.choice(["", "\n"])


print(t)
for _ in range(t):
    old = [one(1 + k // 3) for k in range(rng.randint(0, n))]
    new, moved = [], rng.randint(0, 3)
    for p in old:
        x = rng.random()
        if x < 0.12:
            continue
        q = dict(p, page=p["page"] + moved)
        if x < 0.3 or kind == "spaces":
            q["text"] = spaced(p["text"])
        elif x < 0.4:
            q["text"] = rng.choice(TEXTS)
        new.append(q)
        if rng.random() < 0.15:
            new.append(one(q["page"]))
    if kind != "calm" and rng.random() < 0.6:
        new = [one(1) for _ in range(rng.randint(1, 3))] + new
    if rng.random() < 0.2:
        rng.shuffle(new)
    print(json.dumps({"old": old, "new": new[:100]}))
