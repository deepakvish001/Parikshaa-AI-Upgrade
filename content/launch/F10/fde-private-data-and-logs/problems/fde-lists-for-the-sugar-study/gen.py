import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Kavita Rao", "Imran Sheikh", "Zoë D'Mello", "Lakshmi N", "Arun", "श्री नाथ"]

def dress_name(s):
    r = rng.random()
    s = s.upper() if r < 0.2 else s.lower() if r < 0.4 else s
    return s.replace(" ", rng.choice([" ", "  ", " "])) + rng.choice(["", "", " "])

def dress_card(s):
    r = rng.random()
    return s if r < 0.4 else s.lower() if r < 0.55 else s.replace("-", "") if r < 0.7 else s.replace("-", " ") if r < 0.85 else s[:5] + " " + s[5:]

def dress_phone(s):
    r = rng.random()
    return s if r < 0.4 else "+91 " + s[:5] + " " + s[5:] if r < 0.65 else "0" + s if r < 0.8 else s[:4] + "-" + s[4:]

print(t)
for _ in range(t):
    phones = ["555%07d" % rng.randint(0, 9999999) for _ in range(rng.randint(1, 2))]
    folk = []
    for i in range(rng.randint(1, 2 + n // 5)):
        name = rng.choice(NAMES)
        folk.append(("LP-%05d" % rng.randint(1, 99999), rng.choice(phones), name))
        if rng.random() < (0.5 if kind == "twins" else 0.12):
            folk.append(("LP-%05d" % rng.randint(1, 99999), folk[-1][1], name))
    rows = []
    for _ in range(rng.randint(0 if n < 9 else n // 2, n)):
        card, phone, name = rng.choice(folk)
        row = {"month": "2026-%02d" % rng.randint(1, 12), "test": rng.choice(["HbA1c", "glucose"]), "value": rng.randint(48, 312)}
        share = 0.7 if kind == "nocard" else 0.45
        if rng.random() > share:
            row["card"] = dress_card(card)
        elif rng.random() < 0.5:
            row["card"] = rng.choice([None, "", "-", " - "])
        r = rng.random()
        if r < 0.85:
            row["phone"] = dress_phone(phone)
        elif r < 0.93:
            row["phone"] = rng.choice([None, "", phone[:9], "none"])
        r = rng.random()
        if r < 0.88:
            row["name"] = dress_name(name)
        elif r < 0.95:
            row["name"] = rng.choice([None, "", "  "])
        if rng.random() < 0.15:
            row["remark"] = "call " + name + " first"
        if rng.random() < 0.1:
            row["centre"] = "Hubli"
        rows.append(row)
    print(json.dumps({"study": rng.choice(["sugar", "sugar-2", "heart"]), "word": rng.choice(["kept-in-the-drawer", "ask-the-lab-head"]), "rows": rows}, ensure_ascii=False).replace("  ", "\\u0020 "))
