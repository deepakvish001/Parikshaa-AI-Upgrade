import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    signins = []
    for _ in range(rng.randint(1, 6)):
        if kind == "short":
            life = rng.choice([1, 2, 5, 10, 30, 45, 59, 60, 61, 90, 119, 120, 121])
        else:
            life = rng.choice([90, 120, 300, 600, 900, 3600])
        takes = rng.choice([0, 1, 2, 5, 9, 40, 100] if kind == "slow" else [0, 0, 1, 2, 3])
        signins.append({"takes": takes, "expires_in": life})
    work, clock, began, k, renew = [], 0, None, 0, 0
    for _ in range(rng.randint(1, n)):
        if began is None or clock >= renew:
            r = signins[min(k, len(signins) - 1)]
            k += 1
            began = clock
            renew = clock + r["expires_in"] - min(60, r["expires_in"] // 2)
            clock += r["takes"]
        w = rng.choice([0, 1, 3, 10, 25, 60, 200, 700])
        if rng.random() < 0.35:
            w = max(0, renew - clock + rng.choice([-1, 0, 0, 1, 30]))
        w = min(w, 4000)
        work.append(w)
        clock += w
    print(json.dumps({"signins": signins, "work": work}))
