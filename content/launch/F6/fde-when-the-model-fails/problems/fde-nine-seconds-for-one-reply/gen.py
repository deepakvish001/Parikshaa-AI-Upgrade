import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["queue_note", "find_bag", "find_flight", "search_rules", "old_chats", "model", "second_model", "check_facts", "shorten", "polite", "translate", "save"]
print(t)
for _ in range(t):
    k = rng.randint(1, n)
    steps = []
    for name in NAMES[:k]:
        limit = rng.choice([500, 1000, 2000, 4000, 6000])
        least = rng.choice([1, limit // 4, limit // 2, limit])
        x = rng.random()
        takes = rng.choice([limit, limit + 1, least, 30000]) if x < 0.3 else rng.randint(0, limit)
        steps.append({"name": name, "limit": limit, "least": least, "must": rng.random() < (0.3 if kind == "soft" else 0.5), "takes": takes, "ok": rng.random() < 0.93})
    need_ = sum(s["least"] for s in steps if s["must"])
    waited = rng.choice([0, 0, 100, 1500])
    room = need_ + rng.choice([-1, 0, 0, 1, 500, 2000, 5000]) if kind != "roomy" else need_ + 9000
    print(json.dumps({"deadline": max(1, min(20000, waited + room)), "waited": waited, "steps": steps}))
