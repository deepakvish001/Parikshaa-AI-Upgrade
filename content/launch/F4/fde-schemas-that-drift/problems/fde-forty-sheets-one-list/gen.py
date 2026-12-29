import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
COLS = ["Item", "Design", "Metal", "Mtl.", "Gold wt", "Net Wt (g)", "Making", "Rate/pc", "Size", "Stone", "Tray", "Remark", "Karigar", "रंग", "HM no", "Clasp", "Polish", "Batch", "Box", "Lot", "Photo", "Ready", "Gross"]
FIELDS = ["design_no", "metal", "net_mg", "making_paise", "size", "stone", "tray", "colour", "karigar", "gross_mg", "hallmark", "clasp", "polish", "batch", "box", "lot", "photo", "ready", "price_paise", "note"]
SWAPS = [{"YG": "yellow gold", "WG": "white gold", "yg": "YELLOW"}, {"R": "ruby", "D": "diamond", "NIL": "", " R": "red"}, {"-": "", "NA": "", "na": "", "free": "FS"}]
WORDS = ["YG", " yg", "yg", "WG ", "R", " R", "d", "D", "-", " - ", "NA", "na", "nil", "NIL", "free", "Rose gold", "RG-22", "", " ", "   "]


def amount(places):
    left = rng.choice([0, 1, 4, 8, 16, 19, 35, 64, 129, 1001, 2350, rng.randint(0, 9999999)])
    k = rng.randint(0, places)
    s = str(left)
    if places == 2 and left > 999 and rng.random() < 0.7:
        s = s[:-3] + "," + s[-3:]
        if len(s) > 7:
            s = s[:-6] + "," + s[-6:]
    return s + ("." + "".join(rng.choice("0123456789") for _ in range(k)) if k else "")


print(t)
for _ in range(t):
    cols = rng.sample(COLS, min(len(COLS), n + 2))
    row, mapping = {}, []
    for to in rng.sample(FIELDS, rng.randint(0, min(n, len(FIELDS)))):
        num = rng.random() < (0.8 if kind == "money" else 0.4)
        c = rng.choice(cols)
        if num and c in row:
            continue
        if num:
            step = rng.choice(["grams", "rupees"])
            places = 3 if step == "grams" else 2
            if rng.random() > (0.4 if kind == "holes" else 0.1):
                row[c] = rng.choice(["", " "]) + amount(places) + rng.choice(["", " "]) if rng.random() < 0.85 else rng.choice(["", "  "])
            mapping.append({"to": to, "from": c, "steps": ["trim", step]})
            cols.remove(c)
            if not cols:
                break
        else:
            steps = [rng.choice(["trim", "upper", {"swap": rng.choice(SWAPS)}]) for _ in range(rng.randint(0, 4))]
            if kind == "order":
                steps = [{"swap": rng.choice(SWAPS)}] + steps[:3]
            if rng.random() > (0.5 if kind == "holes" else 0.1) and c not in row:
                row[c] = rng.choice(WORDS)
            mapping.append({"to": to, "from": c, "steps": steps})
    for c in rng.sample(COLS, rng.randint(0, 3)):
        if all(r["from"] != c for r in mapping):
            row.setdefault(c, rng.choice(WORDS))
    keys = list(row)
    rng.shuffle(keys)
    print(json.dumps({"mapping": mapping, "row": {k: row[k] for k in keys}}))
