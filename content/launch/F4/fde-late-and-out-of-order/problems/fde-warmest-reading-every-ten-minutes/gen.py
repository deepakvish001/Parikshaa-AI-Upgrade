import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = rng.choice([1, 5, 10, 10, 15])
    wait = rng.choice([0, 1, 3, 5, 10, 20])
    ahead = rng.choice([0, 1, 2])
    now, messages = rng.randint(0, 40), []
    for i in range(rng.randint(0, n) if n < 60 else n):
        now += rng.choice([0, 1, 2, 3, size // 2 + 1])
        roll = rng.random()
        if roll < (0.3 if kind == "clock" else 0.05):
            made = now + ahead + rng.choice([0, 1, 1, 60])
        elif roll < 0.4 or kind == "road":
            made = now - rng.randint(0, wait + 2 * size)
        elif kind == "limit" and messages:
            top = max(m["made"] for m in messages if m["made"] <= m["at"] + ahead) if any(m["made"] <= m["at"] + ahead for m in messages) else now
            made = (top - wait) // size * size + rng.choice([-1, 0, size - 1])
            if rng.random() < 0.5:
                made = min(now + ahead, (top // size + 1) * size + wait - rng.choice([0, 0, 1]))
        else:
            made = now - rng.choice([0, 0, 0, 1, 2])
        messages.append({"id": "r%d" % (i + 1), "at": now, "made": max(0, made), "temp": rng.randint(-8, 12)})
    print(json.dumps({"messages": messages, "size": size, "wait": wait, "ahead": ahead}))
