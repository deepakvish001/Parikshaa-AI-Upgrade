import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    top = rng.randint(1, 4 if n < 40 else 10)
    messages, plays = [], {}
    for i in range(rng.randint(0, n) if n < 40 else n):
        name = "m%d" % (i + 1)
        m = {"id": name, "truck": rng.choice(["GA-03", "KL-08", "MH-43"]), "temp": rng.randint(-24, 6)}
        roll = rng.random()
        later = ["Busy", "KeyError", "ValueError"]
        if roll < 0.12:
            m["temp"] = rng.choice(["-1x8", "", "ठंडा", None])
            plays[name] = ["Unreadable"]
        elif roll < (0.7 if kind == "busy" else 0.4):
            k = rng.choice([1, top - 1, top, top + 1])
            plays[name] = [rng.choice(later) for _ in range(max(1, k))]
            if rng.random() < 0.7:
                plays[name].append(rng.choice(["ok", "ok", "Unreadable"]))
        if kind == "down" and rng.random() < (1.5 / (n + 1) if n < 40 else 0.004):
            plays[name] = plays.get(name, [])[:rng.randint(0, 2)] + ["Down"]
        messages.append(m)
    print(json.dumps({"max_tries": top, "messages": messages, "plays": plays}))
