import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
pool = ["pan_form", "dose_words", "money_words", "Orders", "links", "rude_words", "long_text", "other_insurer", "capitals", "digits", "night", "caf\u00e9"]
print(t)
for _ in range(t):
    rules = rng.sample(pool, rng.randint(0 if rng.random() < 0.05 else 1, 3 if kind in ("ties", "alone") else 12 if kind == "wide" else 6))
    messages = []
    for _ in range(rng.randint(0 if rng.random() < 0.1 else 1, n)):
        good = rng.random() < (0.5 if kind != "harsh" else 0.85)
        k = rng.choice([0, 1, 1, 2, 3]) if kind != "alone" else rng.choice([0, 1, 1, 1])
        if kind == "harsh":
            k = rng.choice([1, 2, 2, 3])
        fired = [rng.choice(rules) for _ in range(k)] if rules else []
        if len(fired) == 1 and rng.random() < 0.3:
            fired = fired * 2
        messages.append({"good": good, "stopped_by": fired})
    a = rng.choice([1, 40, 50, 100]) if kind == "ties" else rng.randint(1, 200)
    b = a * rng.choice([1, 1, 2]) if kind == "ties" else rng.choice([rng.randint(1, 200), rng.randint(200, 2000), rng.randint(1, 100000)])
    print(json.dumps({"messages": messages, "rules": rules, "good_cost": a, "bad_cost": b}))
