import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WHY = ["rate is missing", "unknown crop", "owner not registered", "bags below 1", "किसान का नाम नहीं", "Unknown crop"]
print(t)
for _ in range(t):
    k = 0 if rng.random() < 0.08 else rng.randint(1, n)
    read = ["L-%d" % x for x in rng.sample(range(100, 100 + 3 * n), k)]
    others = ["L-%d" % x for x in rng.sample(range(900, 950), 3)]
    p = {"mix": 0.3, "refused": 0.8, "smooth": 0.03, "again": 0.5, "dead": 1.0}[kind]
    def one(lot):
        if rng.random() < p:
            a = {"lot": lot, "did": "refused"}
            r = rng.random()
            if r < 0.7:
                a["why"] = rng.choice(WHY)
            elif r < 0.85:
                a["why"] = rng.choice([None, "", "no reason given"])
            return a
        return {"lot": lot, "did": rng.choice(["added", "updated", "same"])}
    answers = [one(lot) for lot in read if rng.random() > (0.5 if kind == "dead" else 0.01 if kind == "smooth" else 0.15)]
    for _ in range(rng.randint(0, 2 if kind != "again" else max(2, k))):
        lot = rng.choice(read + others) if kind != "smooth" else rng.choice(others)
        answers.insert(rng.randint(0, len(answers)), one(lot))
    if kind == "smooth" and rng.random() < 0.3 and answers:
        answers.pop()
    print(json.dumps({"read": read, "answers": answers[:150]}, ensure_ascii=False))
