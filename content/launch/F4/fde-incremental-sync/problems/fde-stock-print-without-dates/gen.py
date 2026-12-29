import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
OWNERS = ["Harpal", "Sunita Devi", "José", "हरपाल", "Harpal ", "harpal", "", "Meena|2"]
CROPS = ["potato", "onion", "apple", "onion, red"]
VALUES = {"owner": lambda: rng.choice(OWNERS), "crop": lambda: rng.choice(CROPS), "bags": lambda: rng.choice([1, 12, 2, 123, 21, "12", 0]),
          "chamber": lambda: rng.choice([1, 2, 3, 12, 23, 11]), "grade": lambda: rng.choice(["A", "B", "", "1"]), "note": lambda: rng.choice(["", "null", "None", "wet", "for sale till Friday, ask the owner first"])}
print(t)
for _ in range(t):
    fields = rng.sample(sorted(VALUES), rng.randint(1, 6) if kind != "join" else rng.randint(2, 6))
    if kind == "join":
        fields = [f for f in fields if f not in ("bags", "chamber")][:4] + ["bags", "chamber"]
    lots = ["K%d" % x for x in rng.sample(range(1, 90), rng.randint(1, n))]
    now = {}
    nights = []
    for d in range(rng.randint(1, 6)):
        rows = []
        for lot in lots:
            if lot not in now:
                now[lot] = {f: VALUES[f]() for f in VALUES if rng.random() < 0.9}
            row = now[lot]
            r = rng.random()
            if kind == "join" and r < 0.5:
                row["bags"], row["chamber"] = rng.choice([(1, 23), (12, 3), (1, 12), (11, 2), (2, 12), (21, 2)])
            elif kind == "null" and r < 0.6:
                f = rng.choice(sorted(VALUES))
                r2 = rng.random()
                if r2 < 0.4:
                    row[f] = None
                elif r2 < 0.8:
                    if row.get(f) is None:
                        row.pop(f, None)
                    else:
                        row[f] = ""
                else:
                    row.pop(f, None)
            elif r < 0.35:
                f = rng.choice(sorted(VALUES))
                row[f] = VALUES[f]()
            if rng.random() < 0.15:
                continue
            items = [("lot", lot)] + list(row.items())
            if kind != "calm" and rng.random() < 0.6:
                items.append(("printed_at", "%02d-12 23:%02d" % (d + 1, rng.randint(0, 59))))
            if kind == "calm":
                items.sort()
            else:
                rng.shuffle(items)
            rows.append(dict(items))
        nights.append(rows)
    print(json.dumps({"fields": fields, "nights": nights}, ensure_ascii=False))
