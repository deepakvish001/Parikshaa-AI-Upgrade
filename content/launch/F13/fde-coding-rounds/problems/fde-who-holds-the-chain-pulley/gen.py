import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
MEN = ["Rafiq", "Sundar", "Jerome", "Naveen", "José", "Ibrahim"]
print(t)
for _ in range(t):
    k = rng.randint(1, 3) if n < 60 else rng.randint(5, 40)
    tools = ["CP-%d" % i for i in rng.sample(range(1, 60), k)]
    place = {x: "room" for x in tools}
    log, number, day = [], 0, 1
    for _ in range(rng.randint(0 if n < 60 else n // 2, n)):
        number += rng.choice([1, 1, 1, 2, 7])
        day = min(366, day + rng.choice([0, 0, 0, 1, 2]))
        tool = rng.choice(tools)
        what = rng.choice(["issue", "issue", "scrap"] if place[tool] == "room" and rng.random() < 0.4 else ["issue"]) if place[tool] == "room" else rng.choice(["pass", "return"])
        if place[tool] == "gone" or rng.random() < (0.05 if kind == "undo" else 0.2):
            what = rng.choice(["issue", "pass", "return", "scrap"])
            if rng.random() < 0.2:
                tool = "XX-1"
        if kind == "undo" and log and rng.random() < 0.35:
            real = [e["n"] for e in log if e["what"] != "undo"]
            of = rng.choice(real[-5:])
            if rng.random() < 0.1 and of - 1 not in {e["n"] for e in log} and of > 1:
                of -= 1
            log.append({"n": number, "day": day, "what": "undo", "of": of})
            continue
        e = {"n": number, "day": day, "what": what, "tool": tool}
        if what in ("issue", "pass"):
            e["to"] = rng.choice(MEN)
        log.append(e)
        if tool in place:
            place[tool] = {"issue": "man", "pass": "man", "return": "room", "scrap": "gone"}[what]
    if kind != "clean":
        log += [rng.choice(log) for _ in range(rng.randint(0, 3)) if log and len(log) < 298]
        if rng.random() < 0.7:
            rng.shuffle(log)
    print(json.dumps({"tools": tools, "log": log}))
