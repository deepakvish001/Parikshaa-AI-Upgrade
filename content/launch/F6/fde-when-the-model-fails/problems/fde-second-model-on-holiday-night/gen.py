import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
W = "my bag is lost in Goa with a sitar and two coats please look again XK4471 flight K712 tomorrow Z\u00fcrich".split()
ERR = ["busy", "down", "timeout", "key", "quota"]


def text(k):
    return " ".join(rng.choice(W) for _ in range(rng.randint(1, k)))


def reply(p, others):
    return {"text": text(6)} if rng.random() < p else {"error": rng.choice(others)}


print(t)
for _ in range(t):
    k = rng.choice([3, 8, 12 if n > 20 else 6])
    turns = []
    side = rng.choice(["passenger", "helper"])
    for i in range(rng.randint(1, n)):
        if i and rng.random() < (0.5 if kind == "rows" else 0.8):
            side = "helper" if side == "passenger" else "passenger"
        turns.append({"who": side, "text": text(k)})
    turns[-1]["who"] = "passenger"
    system = text(k) if rng.random() < 0.9 else ""
    size = len(system.split()) + sum(len(x["text"].split()) for x in turns)
    room = size + rng.randint(0, 5)
    if kind == "tight" or rng.random() < 0.5:
        last = len(turns[-1]["text"].split())
        room = rng.randint(max(1, last + len(system.split()) - 2), size)
    main = reply(0.08, ERR if kind != "mix" else ERR + ["bad_request", "refused"])
    print(json.dumps({"system": system, "turns": turns, "room": min(1000, room), "main": main, "second": reply(0.75, ERR + ["refused", "bad_request"])}))
