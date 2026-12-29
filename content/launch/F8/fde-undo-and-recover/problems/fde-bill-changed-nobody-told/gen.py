import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    orders = ["R-88", "R-90", "R-91"][:rng.randint(1, 3)]
    phones = ["ends 41", "ends 77", "Zoë"][:rng.randint(1, 3)]
    owner = {o: rng.choice(phones) for o in orders}
    k = rng.randint(0, n)
    changes = []
    for i in range(k):
        o = rng.choice(orders)
        what, add = rng.choice([("late fee", 300), ("late fee", 300), ("refund", -450), ("second van", 800), ("helper", 0), ("damage", rng.randint(1, 5000))])
        changes.append({"id": "C-" + str(i + 1), "order": o, "add": add, "what": what, "phone": owner[o] if rng.random() < 0.8 else rng.choice(phones)})
    most = max(1, 3 * k)
    if kind == "calm":
        stops = []
    elif kind == "stops":
        stops = sorted(rng.sample(range(1, most + 6), min(rng.randint(1, 8), most)))
    else:
        stops = sorted({rng.randint(1, most) for _ in range(rng.randint(0, 3))})
    busy = []
    if kind in ("busy", "mix"):
        for _ in range(rng.randint(0, 5 if kind == "busy" else 2)):
            busy.append({p: rng.randint(1, 3) for p in phones if rng.random() < 0.6})
    print(json.dumps({"bills": {o: rng.randint(0, 40) * 100 for o in orders}, "changes": changes, "stops": stops, "busy": busy}))
