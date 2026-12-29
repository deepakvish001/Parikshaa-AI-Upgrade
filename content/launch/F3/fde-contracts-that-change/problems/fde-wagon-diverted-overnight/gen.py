import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
base = {"ARRIVED": "unload", "PLACED": "unload", "LOADED": "wait", "MOVING": "wait", "HELD": "wait", "EMPTY": "skip", "रुका": "wait"}
strange = ["DIVERTED", "SICK LINE", "RE-WEIGH", "PART UNLOADED", "मोड़ा गया"]
for _ in range(t):
    keys = rng.sample(sorted(base), rng.randint(1, len(base)))
    lanes = {k: base[k] for k in keys}
    pool = ["BX-%d" % (41200 + i) for i in range(rng.randint(1, max(1, n // 3)))]
    p = {"mix": 0.3, "new": 0.8, "same": 0.5, "dirty": 0.3}[kind]
    words = strange[:1] if kind == "same" else strange
    events = []
    for _ in range(rng.randint(0, n)):
        s = rng.choice(words) if rng.random() < p else rng.choice(keys)
        if rng.random() < (0.7 if kind == "dirty" else 0.15):
            s = rng.choice([s.lower(), s.title(), " " + s, s + " ", " " + s.lower() + " "])
        events.append({"wagon": rng.choice(pool), "status": s})
    print(json.dumps({"lanes": lanes, "events": events}))
