import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    span = rng.choice([1, 4, 12, 40]) if kind != "rush" else rng.choice([0, 1, 3])
    programs = [{"at": rng.randint(0, span), "takes": rng.choice([1, 1, 2, 3, 5, 9, 20])} for _ in range(rng.randint(1, n))]
    drops = sorted(rng.sample(range(0, span + 25), rng.randint(0, 3)))
    if kind != "calm" and rng.random() < 0.75 and 0 not in drops:
        drops = [0] + drops
    bad = 0.6 if kind == "fails" else 0.12
    signins = [{"takes": rng.choice([1, 2, 3, 4, 8, 15]), "ok": rng.random() >= bad} for _ in range(rng.randint(1, 5))]
    print(json.dumps({"drops": drops, "signins": signins, "programs": programs}))
