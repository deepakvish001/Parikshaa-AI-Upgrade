import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    overlap = {"zero": 0, "wide": rng.randint(30, 120)}.get(kind, rng.randint(1, 40))
    lots = ["P%d" % x for x in range(1, 3 + (n // 6 if kind != "two" else 0) + rng.randint(0, 2))]
    span = rng.choice([30, 100, 300])
    forms = []
    for _ in range(rng.randint(0, n)):
        o = rng.randint(0, span)
        s = o + (rng.randint(0, overlap) if rng.random() < 0.6 else rng.choice([0, overlap]))
        forms.append((s, rng.random(), o, rng.choice(lots)))
    forms.sort()
    rev, entries = {}, []
    for s, _, o, lot in forms:
        rev[lot] = rev.get(lot, 0) + 1
        e = {"lot": lot, "rev": rev[lot], "opened_at": o, "bags": rng.randint(0, 200), "saved_at": s}
        entries.append(e)
        if rng.random() < 0.12:
            entries.append(dict(e))
    entries = entries[:60]
    begin = rng.choice([0, rng.randint(0, span)]) if kind != "back" else rng.randint(span // 3, span)
    portal = {}
    for e in entries:
        if e["saved_at"] <= begin:
            portal[e["lot"]] = e["rev"]
    now, runs = begin, []
    for _ in range(rng.randint(1, 8)):
        now += rng.choice([1, 5, rng.randint(1, 60)]) if kind != "back" else rng.randint(1, 6)
        runs.append(now)
    print(json.dumps({"overlap": overlap, "mark": begin, "portal": portal, "entries": entries, "runs": runs}))
