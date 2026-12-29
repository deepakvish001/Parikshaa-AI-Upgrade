import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
MESSAGES = ["mobile number is wrong", "project is closed", "duplicate enquiry", "budget missing", "नाम खाली है", "agent code unknown"]
print(t)
for _ in range(t):
    status = 200 if kind != "mix" or rng.random() < 0.8 else rng.choice([201, 202, 400, 401, 404, 409, 429, 500, 503])
    data = {}
    r = rng.random()
    if kind == "flags" or r < 0.7:
        data["success"] = rng.choice([True, True, True, False, "false", "False", "FALSE", "true"])
    r = rng.random()
    if r < 0.25:
        data["errors"] = []
    elif r < 0.35:
        data["errors"] = None
    elif r < (0.7 if kind == "lists" else 0.55):
        data["errors"] = [{"code": rng.randint(1, 99), "message": rng.choice(MESSAGES)} for _ in range(rng.randint(1, n))]
    r = rng.random()
    if r < 0.75:
        data["enquiry_id"] = rng.choice([0, 0, rng.randint(1, 10 ** 9)])
    elif r < 0.88:
        data["enquiry_id"] = None
    body = json.dumps(data, ensure_ascii=False)
    if status != 200 and rng.random() < 0.6:
        body = rng.choice(["", "<h1>Busy</h1>", "Service down", "[]"])
    print(json.dumps({"status": status, "body": body}))
