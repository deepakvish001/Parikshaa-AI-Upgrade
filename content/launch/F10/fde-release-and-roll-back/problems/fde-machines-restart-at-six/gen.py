import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["bank", "fares", "printer", "camera", "adverts", "coins", "gate", "passes"]
print(t)
for _ in range(t):
    lim = {"start": rng.choice([20, 60, 120]), "beat": rng.choice([5, 10, 15]), "link": rng.choice([10, 30, 60])}
    now = rng.randint(4000, 10**6 if kind == "big" else 9000)

    def at(limit, bad):
        r = rng.random()
        if r < 0.08:
            return None
        if r < 0.4:
            return now - limit - rng.choice([0, 1])
        return now - (rng.randint(limit + 1, 3 * limit) if rng.random() < bad else rng.randint(0, limit))

    set_up = rng.random() < (0.3 if kind == "start" else 0.8)
    started = now - (rng.randint(200, 4000) if set_up else rng.choice([0, lim["start"] - 1, lim["start"], lim["start"] + 1, rng.randint(0, 200)]))
    beat = at(lim["beat"], 0.2) if set_up else (None if rng.random() < 0.6 else at(lim["beat"], 0.5))
    links = {}
    for name in rng.sample(NAMES, rng.randint(0, n)):
        links[name] = {"must": rng.random() < 0.6, "ok_at": at(lim["link"], 0.8 if kind == "bank" else 0.15)}
    if kind == "bank" and set_up:
        beat = now - rng.randint(0, lim["beat"])
    print(json.dumps({"machine": {"started": started, "set_up": set_up, "beat": beat, "leaving": rng.random() < 0.15, "links": links}, "now": now, "limits": lim}))
