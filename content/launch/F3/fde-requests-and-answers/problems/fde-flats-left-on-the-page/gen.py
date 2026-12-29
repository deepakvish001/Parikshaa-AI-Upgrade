import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    answers = []
    for i in range(rng.randint(1, n)):
        if kind == "repair":
            status = rng.choice([200, 503, 503, 500, 502])
        elif kind == "removed":
            status = rng.choice([200, 404, 404, 503])
        else:
            status = rng.choice([200, 200, 200, 202, 206, 301, 400, 401, 403, 404, 410, 429, 500, 502, 503, 504])
        zero = json.dumps({"available": 0, "message": "under repair"})
        if status == 200:
            body = json.dumps({"available": rng.choice([0, 1, rng.randint(0, 5000)])})
        elif status == 404:
            body = rng.choice(["", '{"error": "no such project"}', zero])
        else:
            body = rng.choice([zero, zero, zero, "", "Service down", "<html><h1>Busy</h1></html>", '{"available": null}', "{"])
        answers.append({"status": status, "body": body})
    print(json.dumps({"old": rng.choice([None, 0, rng.randint(0, 5000), rng.randint(0, 5000)]), "answers": answers}))
