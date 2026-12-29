import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TEXTS = {"origin": ["TPE", "Taiwan", "TW", "ताइवान"], "unit": ["C/T", "carton", "PCS"], "total": ["1240", "1340"], "tariff_code": ["8481", "8481.80"]}
print(t)
for _ in range(t):
    fields = rng.sample(list(TEXTS), rng.randint(1, 4 if n > 30 else 2))
    if kind == "one":
        fields = ["origin"]
    habits = [f for f in TEXTS if f != "total" and (kind == "one" or rng.random() < 0.8)]
    suppliers = ["Luma", "Müller"][:rng.randint(1, 2)]
    events, seen = [], {}
    for _ in range(rng.randint(0, n)):
        x = rng.random()
        if seen and x < (0.6 if kind in ("one", "fixes") else 0.45):
            pid = rng.choice(list(seen)[-6:])
            f = rng.choice(list(seen[pid]["fields"]))
            events.append({"fix": {"id": pid, "field": f, "value": rng.choice(TEXTS[f][1:] if rng.random() < 0.8 else TEXTS[f])}})
            continue
        if seen and x < (0.75 if kind == "again" else 0.6):
            pid = rng.choice(list(seen))
            sup = seen[pid]["supplier"]
        else:
            pid, sup = "P%d" % (len(seen) + 1), rng.choice(suppliers)
        p = {"id": pid, "supplier": sup, "fields": {f: None if rng.random() < (0.3 if kind == "gaps" else 0.1) else TEXTS[f][0] if rng.random() < 0.75 else rng.choice(TEXTS[f]) for f in fields}}
        seen[pid] = p
        events.append({"show": p})
    proof = rng.choice([1, 1, 2, 2, 3]) if n <= 60 else rng.randint(1, 5)
    print(json.dumps({"habits": habits, "proof": proof, "events": events}, ensure_ascii=False, separators=(",", ":")))
