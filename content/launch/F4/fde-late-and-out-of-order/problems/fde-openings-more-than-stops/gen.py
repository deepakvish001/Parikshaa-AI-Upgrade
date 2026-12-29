import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    keep = rng.choice([0, 1, 5, 10, 30]) if n < 40 else rng.choice([10, 60, 240, 1440])
    now, messages, sent = rng.randint(0, 50), [], []
    for i in range(rng.randint(0, n) if n < 40 else n):
        now += rng.choice([0, 0, 1, 1, 2, keep // 3 + 1])
        roll = rng.random()
        if sent and roll < (0.6 if kind == "again" else 0.35):
            made, name = rng.choice(sent[-12:] if rng.random() < 0.8 else sent)
        else:
            if kind == "limit":
                back = rng.choice([0, keep - 1, keep, keep + 1])
            elif kind == "late":
                back = rng.randint(0, keep + 2)
            else:
                back = rng.choice([0, 0, 1, rng.randint(0, 2 * keep + 1)])
            made = max(0, now - max(0, back))
            name = "d%d" % (len(sent) + 1) if rng.random() < 0.9 else "द्वार-%d" % (len(sent) + 1)
            sent.append((made, name))
        if made <= now:
            messages.append([now, made, name])
    print(json.dumps({"keep": keep, "messages": messages}))
