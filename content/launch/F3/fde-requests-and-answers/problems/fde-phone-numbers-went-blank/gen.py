import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
KINDS = {"phone": "text", "email": "text", "name": "text", "city": "text", "agent": "text", "budget": "num", "floor": "num", "visits": "num", "loan": "flag", "call_ok": "flag", "projects": "list", "tags": "list"}


def real(name):
    k = KINDS[name]
    if k == "text":
        return rng.choice(["Pune", "Zoë", "आशा", "98200 11111", "a@b.example"])
    if k == "num":
        return rng.choice([0, 0, 1, rng.randint(2, 10 ** 9)])
    if k == "flag":
        return rng.random() < 0.5
    return [rng.choice(["GRN", "SKY", "LKV"]) for _ in range(rng.randint(0, 2))]


print(t)
for _ in range(t):
    names = list(KINDS)
    ours = {k: real(k) for k in rng.sample(names, rng.randint(0, min(n, len(names))))}
    update = {}
    for name in rng.sample(names, rng.randint(0, min(n, len(names)))):
        r = rng.random()
        if kind == "zero":
            update[name] = {"text": "Pune", "num": 0, "flag": False, "list": []}[KINDS[name]]
        elif kind == "blank" and KINDS[name] == "text":
            update[name] = rng.choice(["", " ", "   ", None])
        elif r < 0.25:
            update[name] = None
        elif r < 0.5 and KINDS[name] == "text":
            update[name] = rng.choice(["", "  "])
        elif r < 0.7 and name in ours:
            update[name] = ours[name]
        else:
            update[name] = real(name)
    print(json.dumps({"ours": ours, "update": update}).replace("  ", " \\u0020"))
