import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    lasts = rng.randint(1, 6 if kind != "long" else 60)
    orders = ["R-88"] if kind in ("one", "late") else ["R-88", "R-90", "R-91"][:rng.randint(1, 3)]
    now, count, events = rng.randint(0, 5), {}, []
    for _ in range(rng.randint(0, n)):
        now += rng.choice([0, 0, 1, 1, 2, lasts - 1, lasts] + ([lasts, lasts + 1] if kind == "late" else []))
        order = rng.choice(orders)
        top = count.get(order, 0)
        x = rng.random()
        if x < 0.45 or not top:
            events.append(["take", order, rng.choice(["delivery", "pickup"]), now])
            count[order] = top + 1
        else:
            guess = max(1, rng.choice([top, top - 1, top - 2, 1, 2, top // 2]))
            if x < (0.9 if kind != "back" else 0.7):
                events.append(["save", order, guess, now])
            else:
                events.append(["leave", order, guess])
    if rng.random() < 0.2:
        events.append(["save", "R-7", 1, now])
    print(json.dumps({"lasts": lasts, "events": events[:200]}))
