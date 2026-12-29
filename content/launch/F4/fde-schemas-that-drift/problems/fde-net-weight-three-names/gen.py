import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = [
    ("net_weight", ["Wt", "Net Wt", "Net Weight"], True),
    ("design", ["Item", "Design No"], False),
    ("making", ["Making", "MC", "Making Charge", "Charge"], True),
    ("metal", ["Metal"], False),
    ("stone", ["Stn", "Stone"], False),
    ("size", ["Size", "Ring Size"], True),
]
SAME = [["4.5", "4.50", "04.5", "4.500"], ["12", "12.0", "012"], ["0", "0.0", "00"], ["1250", "1250.00"]]
WORDS = ["RN-204", "rn-204", "ruby", "Ruby", "gold", "4.5"]
DAYS = ["2026-06-29", "2026-06-30", "2026-07-01", "2026-12-31", "2027-01-01"]
print(t)
for _ in range(t):
    fields = []
    for f, names, num in rng.sample(FIELDS, rng.randint(1, 4)):
        fields.append({"field": f, "names": names, "old_until": rng.choice(DAYS[:3] if kind == "edge" else DAYS), "number": num})
    day = rng.choice(DAYS[:3]) if kind == "edge" else DAYS[-1] if kind == "late" else DAYS[0] if kind == "early" else rng.choice(DAYS)
    rows = []
    for _ in range(rng.randint(0, n)):
        row = {}
        for f in fields:
            group = rng.choice(SAME)
            word = rng.choice(WORDS)
            for name in f["names"]:
                r = rng.random()
                if r < 0.3:
                    continue
                if r < 0.5:
                    row[name] = rng.choice(["", "  ", None])
                    continue
                v = rng.choice(group) if f["number"] else word
                if rng.random() < 0.1:
                    v = rng.choice(rng.choice(SAME)) if f["number"] else rng.choice(WORDS)
                row[name] = rng.choice(["", " "]) + v + rng.choice(["", " "])
        rows.append(row)
    print(json.dumps({"fields": fields, "day": day, "rows": rows}))
