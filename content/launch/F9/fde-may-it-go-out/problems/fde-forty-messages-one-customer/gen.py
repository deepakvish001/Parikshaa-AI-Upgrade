import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if kind == "big" else rng.randint(0, n)
    crowd = max(1, rng.randint(size // 3, size)) if size else 1
    ids = ["C-%d" % i for i in rng.sample(range(1, 999), crowd)]
    loud = rng.choice(ids)
    side = rng.choice([1, 1, -1])
    messages = []
    for i in range(size):
        who = loud if kind == "loud" and rng.random() < 0.4 else rng.choice(ids)
        x = rng.random()
        if kind == "loud" and who == loud:
            pair = (side < 0, side > 0) if x < 0.9 else (True, True)
        elif kind == "calm":
            pair = (True, True) if x < 0.75 else (False, True) if x < 0.92 else (True, False)
        else:
            pair = (False, True) if x < 0.35 else (True, False) if x < 0.58 else (x < 0.8, x < 0.8)
        messages.append({"customer": who, "old_ok": pair[0], "new_ok": pair[1]})
    rounds = rng.choice([200, 400, 1000]) if kind == "big" else rng.choice([1, 2, 4, 5, 10, 20, 40])
    if kind == "big":
        rounds = min(rounds, 60000 // crowd)
    print(json.dumps({"messages": messages, "rounds": rounds, "sure": rng.choice([50, 80, 90, 95, 100]), "seed": rng.randint(1, 10 ** 9)}))
