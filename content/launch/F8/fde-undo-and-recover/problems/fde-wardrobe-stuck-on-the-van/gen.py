import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
UNDO = ["release_item", "cancel_van", "unload", "cancel_lift", "send_sorry"]
print(t)
for _ in range(t):
    done = []
    k = rng.randint(0, n)
    for i in range(k):
        name = rng.choice(["hold", "van", "load", "lift", "text"]) + "-" + str(i + 1)
        near = [s["name"] for s in done[-6:]]
        if kind == "tower":
            on = near[-1:] if rng.random() < 0.85 else []
        else:
            on = rng.sample(near, min(len(near), rng.choice([0, 1, 1, 2])))
        x = rng.random()
        if kind == "busy":
            says = ["busy"] * rng.randint(0, 4) + [rng.choice(["ok", "ok", "gone", "no"])]
        elif kind == "calm" or x < 0.6:
            says = [rng.choice(["ok", "ok", "ok", "gone"])]
        elif x < 0.85:
            says = ["busy"] * rng.randint(1, 3) + [rng.choice(["ok", "gone", "no"])]
        else:
            says = ["no"]
        undo = None if rng.random() < 0.06 else rng.choice(UNDO)
        done.append({"name": name, "undo": undo, "ref": "K-" + str(i + 1), "on": on, "says": says})
    print(json.dumps(done))
