import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
kind = A[3]
t, budget = A[1], A[2]
def hhmm():
    return "%02d:%02d" % (rng.randint(0, 23), rng.randint(0, 59))
def scalar():
    if kind == "na" and rng.random() < 0.6:
        return "NA"
    if kind == "falsy" and rng.random() < 0.7:
        return rng.choice([0, False, "", None])
    return rng.choice(["NA", "NA", 0, 7, 120, False, True, "", None, "ok", "na", hhmm(), "7:5", "fever"])
keys = ["pulse", "seenAt", "givenAt", "At", "Atul", "note", "time", "ward", "bed", "list", "info", "at"]
def node(depth, left):
    left[0] -= 1
    r = rng.random()
    if depth >= 5 or left[0] <= 0 or r < 0.5:
        return scalar()
    if r < 0.7:
        return [node(depth + 1, left) for _ in range(rng.randint(0, 5))]
    return obj(depth, left)
def obj(depth, left):
    names = rng.sample(keys, rng.randint(0, 4))
    if kind == "bed" and rng.random() < 0.6:
        names = list(dict.fromkeys(names + ["ward", "bed"]))
    out = {}
    for k in names:
        if k.endswith("At") and rng.random() < 0.6:
            out[k] = hhmm()
        else:
            out[k] = node(depth + 1, left)
    return out
print(t)
for _ in range(t):
    while True:
        left = [budget]
        if rng.random() < 0.08:
            top = "NA"
        elif rng.random() < 0.3:
            top = [node(1, left) for _ in range(rng.randint(0, 6))]
        else:
            top = obj(0, left)
        text = json.dumps(top, separators=(",", ":"))
        if len(text) <= 1500:
            break
    print(text)
