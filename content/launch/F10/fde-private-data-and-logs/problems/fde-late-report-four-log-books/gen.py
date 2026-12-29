import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SYSTEMS = ["patients", "machines", "sms", "billing", "couriers"]
GOOD = "abcdefghjkmnpqrstuvwxyzABCDEFGH0123456789-"

def some_id():
    k = rng.random()
    if kind == "odd":
        k = 0.4 + 0.6 * k
    if k < 0.4:
        return "".join(rng.choice(GOOD) for _ in range(rng.randint(8, 36)))
    if k < 0.6:
        return "".join(rng.choice(GOOD) for _ in range(rng.choice([0, 1, 7, 8, 9, 35, 36, 37, 80])))
    base = "".join(rng.choice(GOOD) for _ in range(rng.randint(8, 30)))
    at = rng.randint(0, len(base))
    if k < 0.75:
        return base + "\n"
    if k < 0.85:
        return base[:at] + rng.choice(["é", "अ", "５", "ß"]) + base[at:]
    return base[:at] + rng.choice([" ", "_", "\n", "/", ".", "\t"]) + base[at:]

print(t)
for i in range(t):
    headers = {}
    if rng.random() < 0.6:
        headers["Accept"] = "application/json"
    if rng.random() < (0.95 if kind in ("odd", "spelling") else 0.7):
        name = rng.choice(["X-Request-Id", "x-request-id", "X-REQUEST-ID", "X-Request-ID", "x-Request-id"])
        headers[name] = some_id()
    if rng.random() < 0.3:
        headers[rng.choice(["Request-Id", "X-Request", "X-Request-Id2"])] = some_id()
    needs = [rng.choice(SYSTEMS) for _ in range(rng.randint(0, n))]
    answers = {}
    for s in SYSTEMS:
        if rng.random() < (0.35 if kind == "fails" else 0.08):
            answers[s] = rng.choice([500, 503, 404, 201, 0, 429])
    path = "/book/" + str(rng.randint(100, 999))
    fresh = ["new-%05d-%d" % (rng.randint(0, 99999), j) for j in range(3)]
    print(json.dumps({"request": {"path": path, "headers": headers, "needs": needs}, "fresh": fresh, "answers": answers}, ensure_ascii=False))
