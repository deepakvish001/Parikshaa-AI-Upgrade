import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    rules = {"window": rng.choice([1, 2, 3, 5]), "enough": rng.choice([0, 5, 10, 20]), "least": rng.choice([1, 2, 3, 5]), "times": rng.choice([1, 2, 2, 3]),
             "bad": rng.choice([1, 2, 3]), "good": rng.choice([2, 3, 4, 6]), "ignore": rng.choice([[], ["declined"], ["declined", "left"]])}
    if kind == "long":
        rules.update(window=rng.randint(5, 30), bad=rng.randint(4, 12), good=rng.randint(5, 30), enough=rng.choice([50, 200]))
    share = rng.choice([1, 2, 5, 10])
    minutes, fault = [], 0.0
    for i in range(rng.randint(max(1, n // 2), n)):
        if rng.random() < 0.2:
            fault = rng.choice([0, 0, 0.1, 0.3])
        bank = rng.choice([0, 0, 0, 0.1, 0.4]) if kind != "bank" else rng.choice([0, 0.3, 0.5])
        pair = []
        for g in (0, 1):
            tries = rng.randint(0, 12) if g == 0 else rng.randint(0, 12) * share
            if kind == "quiet" and rng.random() < 0.5:
                tries = 0 if g else rng.randint(0, 3)
            if kind == "alone" and g and rng.random() < 0.8:
                tries = 0
            if kind == "long":
                tries = rng.randint(20, 400) * (1 if g == 0 else share)
            errors, left = {}, tries
            for name, p in (("bank", bank), ("printer", fault if g == 0 else 0.02), ("declined", 0.15), ("left", 0.05)):
                hit = min(left, int(tries * p + rng.random()))
                if hit:
                    errors[name] = hit
                    left -= hit
            pair.append({"tries": tries, "errors": errors})
        minutes.append(pair)
    if kind == "even":
        for new, old in minutes:
            e = rng.randint(0, new["tries"])
            new["errors"] = {"printer": e} if e else {}
            old["tries"] = new["tries"] * rules["times"]
            old["errors"] = {"bank": e} if e else {}
            if rng.random() < 0.2 and e < new["tries"]:
                new["errors"]["printer"] = e + 1
    print(json.dumps({"rules": rules, "minutes": minutes}))
