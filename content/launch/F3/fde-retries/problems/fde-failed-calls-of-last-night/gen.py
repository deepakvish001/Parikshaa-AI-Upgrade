import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    calls = []
    for i in range(rng.randint(0 if kind == "mix" else 1, n)):
        c = {"id": "c%d" % (i + 1), "method": rng.choice(["POST", "PATCH"] if kind == "writes" else ["GET", "POST", "POST", "PUT", "PATCH", "DELETE"])}
        x = rng.random()
        if x < 0.3:
            c["error"] = rng.choice(["timeout", "timeout", "refused"])
        elif x < 0.8 or kind == "writes":
            c["status"] = rng.choice([408, 429, 500, 502, 503, 504])
        else:
            c["status"] = rng.choice([400, 401, 403, 404, 409, 410, 422, 501, 505, rng.randint(400, 599)])
        y = rng.random()
        if y < 0.25:
            c["idem_key"] = "k-%d" % rng.randint(100, 999)
        elif y < 0.4:
            c["idem_key"] = None
        elif y < 0.55:
            c["idem_key"] = ""
        calls.append(c)
    print(json.dumps(calls))
