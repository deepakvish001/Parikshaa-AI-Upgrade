import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    most = rng.randint(1, 4) if kind != "long" else rng.randint(1, 20)
    span = rng.choice([1, 5, 10, 20, 30]) if kind != "long" else rng.choice([600, 3600, 86400])
    phones = ["98%08d" % rng.randint(0, 99999999) for _ in range(rng.randint(1, 3 if kind != "long" else 8))]
    calls, events, now = {}, [], rng.randint(0, 40)
    for _ in range(rng.randint(1, n)):
        now += rng.choice([0, 0, 1, 2, 3, 5, span // 2, span]) if kind != "long" else rng.choice([0, 1, 60, span // most, span // 7])
        now = min(now, 1000000)
        phone = rng.choice(phones)
        mine = calls.setdefault(phone, [])
        if rng.random() < (0.4 if kind == "drops" else 0.12) and (mine or rng.random() < 0.3):
            at = rng.choice(mine[-most - 1:]) if mine and rng.random() < 0.85 else rng.randint(0, now)
            events.append({"at": now, "phone": phone, "dropped": at})
            if at in mine:
                mine.remove(at)
        else:
            events.append({"at": now, "phone": phone})
            if sum(1 for x in mine if now - x < span) < most:
                mine.append(now)
    print(json.dumps({"most": most, "span": span, "events": events}))
