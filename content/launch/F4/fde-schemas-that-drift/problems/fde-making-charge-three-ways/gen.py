import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
COLS = ["Basis", "Rate", "Rate/pc", "Fixed", "Metal", "Size", "Stone", "Remark", "Grade", "Sold by"]
TEXTS = {"Basis": ["gm", "GM", "pc", "Piece", "fixed"], "Metal": ["gold", "Silver", "GOLD"], "Grade": ["A", "b", "B"], "Sold by": ["pair", "Pair", "set"]}
FIELDS = ["making_rate", "making_basis", "metal", "size", "stone", "grade", "unit", "note", "discount", "tray", "finish", "clasp"]


def cell(c):
    r = rng.random()
    if r < (0.45 if kind == "blank" else 0.2):
        return rng.choice(["", " ", None])
    s = rng.choice(TEXTS[c]) if c in TEXTS else rng.choice(["450", "0", "1200", "18", "free", "ruby"])
    return rng.choice(["", " "]) + s + rng.choice(["", "", " "])


def cond():
    if rng.random() < 0.35:
        return {"column": rng.choice(COLS), "filled": rng.random() < 0.6}
    c = rng.choice(list(TEXTS))
    return {"column": c, "is": [x.lower() if rng.random() < 0.5 else x for x in rng.sample(TEXTS[c], rng.randint(1, 3))]}


print(t)
for _ in range(t):
    row = {c: cell(c) for c in COLS if rng.random() < 0.85}
    mapping = []
    for to in rng.sample(FIELDS, rng.randint(1, min(n, 12))):
        choices = []
        for _ in range(rng.randint(0, 6 if kind == "many" else 3)):
            ch = {"take": rng.choice(COLS)} if rng.random() < 0.75 else {"value": rng.choice(["gram", "piece", 0, "", None, 450, False])}
            k = rng.randint(0, 4 if kind == "many" else 2)
            if k or rng.random() < 0.3:
                ch["when"] = [cond() for _ in range(k)]
            choices.append(ch)
        f = {"to": to, "choices": choices}
        if rng.random() < 0.7:
            f["default"] = rng.choice([0, "", False, None]) if kind == "zero" or rng.random() < 0.3 else rng.choice([450, "gold", "as told", "0"])
        mapping.append(f)
    print(json.dumps({"mapping": mapping, "row": row}))
