import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["send the bag to your hotel", "open a claim", "call you at 9:00", "tell the desk in Leh", "pay for a toothbrush", "book a taxi for the bag"]
print(t)
for _ in range(t):
    now = rng.choice([rng.randint(0, 200), rng.randint(0, 100000)])
    ev = []
    names = rng.sample(NAMES, rng.randint(1, len(NAMES) if n > 6 else 3))
    for _ in range(rng.randint(0, n)):
        if rng.random() < (0.6 if kind == "ages" else 0.3):
            e = {"kind": "answer", "from": "saved" if kind == "ages" else rng.choice(["model", "saved", "rules"])}
            if e["from"] == "saved":
                e["saved_at"] = max(0, now - rng.choice([0, 1, 2, 59, 60, 61, 119, 120, 121, rng.randint(0, 5000)]))
        else:
            e = {"kind": "action", "name": rng.choice(names), "result": rng.choice(["failed", "no_reply", "no_reply"] if kind == "unsure" and rng.random() < 0.8 else ["ok", "failed", "no_reply"])}
            if e["result"] == "ok" and rng.random() < 0.7:
                e["ref"] = "H-%d" % rng.randint(100, 999)
        ev.append(e)
    print(json.dumps({"now": now, "events": ev}))
