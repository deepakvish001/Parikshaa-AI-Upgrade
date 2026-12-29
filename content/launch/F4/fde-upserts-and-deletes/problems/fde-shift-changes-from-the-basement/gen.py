import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
STARTS = ["06:00", "08:00", "14:00", "20:00", "22:30"]
print(t)
for _ in range(t):
    want = rng.randint(n // 2, n)
    messages = []
    while len(messages) < want:
        shift = "SH-%d" % (len({m["shift"] for m in messages}) + 1)
        version = 0
        for _ in range(rng.randint(1, 6 if n < 200 else 12)):
            version += 1 if rng.random() < 0.8 else rng.randint(2, 40)
            if rng.random() < {"mix": 0.25, "cancel": 0.5, "reopen": 0.4, "order": 0.2}[kind] and version > 1:
                messages.append({"shift": shift, "version": version, "cancelled": True})
            else:
                messages.append({"shift": shift, "version": version, "start": rng.choice(STARTS), "worker": rng.choice([None, "W1", "W7", "W12"])})
    messages = messages[:want]
    messages += [dict(rng.choice(messages)) for _ in range(rng.randint(0, max(1, want // 4)))] if messages else []
    if kind != "order":
        key = {id(m): i + rng.randint(0, 6 if n < 200 else 60) for i, m in enumerate(messages)}
        messages.sort(key=lambda m: key[id(m)])
    if kind in ("mix", "cancel") and rng.random() < 0.5:
        rng.shuffle(messages)
    print(json.dumps({"messages": messages[:1000]}))
