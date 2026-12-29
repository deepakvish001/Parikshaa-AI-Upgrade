import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)


def commas(kg):
    s = str(kg)
    if len(s) <= 3:
        return s
    head, parts = s[:-3], [s[-3:]]
    while head:
        parts.insert(0, head[-2:])
        head = head[:-2]
    return ",".join(parts)


for _ in range(t):
    limit = rng.choice([0, 50, 60000, 81300, 100000, 200000])
    wagons = []
    for i in range(rng.randint(0, n)):
        kg = rng.choice([limit, max(0, limit - 1), min(200000, limit + 1), rng.randint(0, 200000), rng.randint(20000, 99000)])
        way = rng.choice({"mix": ["int", "int", "text", "comma", "space", "bad"], "text": ["text", "comma", "space"], "bad": ["bad", "bad", "int"]}[kind])
        w = {"no": "BX-%05d" % (rng.randint(0, 899) * 100 + i)}
        if way == "int":
            w["kg"] = kg
        elif way == "text":
            w["kg"] = str(kg)
        elif way == "comma":
            w["kg"] = commas(kg)
        elif way == "space":
            w["kg"] = rng.choice(["", " "]) + commas(kg) + " "
        else:
            bad = rng.choice([None, "", " ", "NA", "58.2 t", "-40", "58200.5", True, False, "५८२००", "²", ",", "missing", "5e4", "+700", "58 200"])
            if bad != "missing":
                w["kg"] = bad
        wagons.append(w)
    print(json.dumps({"limit": limit, "wagons": wagons}))
