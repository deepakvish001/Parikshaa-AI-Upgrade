import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SCHEMES = ["pension", "cycle", "pond", "ration"]
PLACES = ["Nadipur", "Kesargaon", "Belwadi", "Sonpahari"]
DAYS = ["2025-04-01", "2025-12-31", "2026-03-31", "2026-04-01", "2026-07-09", "2026-07-10", "2026-07-11", "2026-12-31", "2027-03-31"]
LANGS = ["en", "hi", "mr", "bn", "ta"]
print(t)
for _ in range(t):
    m = rng.randint(n // 2 if kind == "large" else 0, n)
    top = 1000 if kind == "large" else rng.choice([2, 5, 100])
    rows, no = [], 0
    schemes = SCHEMES[:rng.randint(1, 4)]
    while len(rows) < m:
        no += 1
        order = "%s/%d" % (rng.choice(["PEN", "WCD", "RD"]), no)
        scheme = rng.choice(schemes)
        langs = rng.sample(LANGS, rng.randint(1, 3 if kind != "copies" else 5))
        a, b = sorted(rng.sample(DAYS, 2)) if rng.random() < 0.9 else [rng.choice(DAYS)] * 2
        where = [] if rng.random() < 0.5 else rng.sample(PLACES, rng.randint(1, 3))
        for lang in langs:
            row = {"id": "%s-%s" % (order, lang), "order": order, "scheme": scheme, "lang": lang, "districts": list(where),
                   "start": a, "end": None if rng.random() < 0.4 else b, "score": rng.randint(0, top)}
            if kind == "copies" and rng.random() < 0.3:
                row["districts"] = rng.sample(PLACES, 2)
            if len(rows) < m:
                rows.append(row)
    rng.shuffle(rows)
    caller = {"scheme": None if rng.random() < 0.25 else rng.choice(schemes), "district": None if rng.random() < 0.2 else rng.choice(PLACES),
              "day": rng.choice(DAYS[2:]), "lang": rng.choice(["hi", "hi", "mr", "en", "ta"])}
    print(json.dumps({"rows": rows, "caller": caller, "k": rng.randint(1, 20 if kind == "large" else 4)}))
