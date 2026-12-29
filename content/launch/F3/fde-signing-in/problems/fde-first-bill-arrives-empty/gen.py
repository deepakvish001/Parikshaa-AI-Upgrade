import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["Meera Stores", "Jain & Sons", "Nāgpur Tyres", "Lotus Tea", "Anand Dairy"]
for _ in range(t):
    bills = []
    for i in range(rng.randint(1, n)):
        r = rng.random()
        status = 201 if r < 0.65 else rng.choice([403, 403, 409, 422, 500])
        if kind == "refused" and rng.random() < 0.5:
            status = 403
        p = 0.6 if kind in ("dropped", "gone") else 0.25
        bills.append({"text": "%s: Rs %d" % (rng.choice(names), rng.randint(1, 9000)), "status": status, "drop": rng.random() < p})
    choice = {"gone": ["none", "dead", "ok"], "refused": ["ok"], "dropped": ["ok", "ok", "dead"]}.get(kind, ["ok", "ok", "ok", "dead", "none"])
    renewals = [rng.choice(choice) for _ in range(rng.randint(1, 5))]
    print(json.dumps({"bills": bills, "renewals": renewals}))
