import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    names = rng.sample(["link", "risk", "app", "vault", "prices"], rng.randint(1, 4))
    cutoff = 32880000
    wide = 20 if n < 1000 else 5000
    off = {m: rng.randint(-wide, wide) for m in names}
    only = {m: rng.choice(["both", "both", "both", "out", "in"]) if kind != "one" else rng.choice(["out", "in"]) for m in names}
    messages = []
    size = rng.randint(0, n) if n < 1000 else n
    for _ in range(size):
        m = rng.choice(names)
        way = only[m] if only[m] != "both" else rng.choice(["out", "in"])
        real = cutoff + rng.randint(-10 * wide, 10 * wide)
        delay = rng.choice([0, 1, 2, rng.randint(0, wide)])
        shift = off[m]
        if kind == "jump" and real > cutoff and m == names[0]:
            shift += rng.choice([-wide, wide])
        if way == "out":
            messages.append({"from": "gateway", "to": m, "sent": real, "got": real + delay + shift})
        else:
            messages.append({"from": m, "to": "gateway", "sent": real + shift, "got": real + delay})
    asked = []
    for _ in range(rng.randint(1, 8) if n < 1000 else 1000):
        m = rng.choice(names + ["gateway", "mail"]) if rng.random() < 0.3 else rng.choice(names)
        near = off.get(m, 0)
        highs = [x["got"] - x["sent"] for x in messages if x["to"] == m][:50] if n < 1000 else []
        lows = [x["sent"] - x["got"] for x in messages if x["from"] == m][:50] if n < 1000 else []
        spot = rng.choice([near] + ([min(highs)] if highs else []) + ([max(lows)] if lows else []))
        asked.append({"machine": m, "at": cutoff + spot + rng.choice([-1, 0, 0, 1, rng.randint(-2 * wide, 2 * wide)])})
    print(json.dumps({"messages": messages, "asked": asked, "cutoff": cutoff}))
