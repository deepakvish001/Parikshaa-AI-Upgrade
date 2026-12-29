import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
tools = {"cab_price": "read", "book_cab": "key", "book_camp": "find", "pay_permit": "blind", "book_raft": "key", "send_guide": "blind"}
print(t)
for _ in range(t):
    pool = list(tools)
    if kind == "twins":
        pool = rng.sample(["book_cab", "book_camp", "book_raft"], 1) + (["cab_price"] if rng.random() < 0.5 else [])
    elif kind == "find":
        pool = ["book_camp", "cab_price"]
    elif kind == "blind":
        pool = ["pay_permit", "send_guide", "book_cab"]
    steps = []
    for _ in range(rng.randint(0 if kind == "mix" else 1, n)):
        steps.append({"tool": rng.choice(pool), "args": {"day": rng.randint(1, 2), "for": rng.choice(["Das", "Das", "मेहता"])}})
    m = len(steps)
    crashes, used = [], set()
    for _ in range(rng.randint(0 if kind == "mix" else 1, 4 if n < 15 else 20)):
        call = rng.randint(1, min(60, m + 3))
        if call not in used:
            used.add(call)
            crashes.append({"call": call, "when": rng.choice(["before", "after", "after"])})
    if kind != "mix" and m and rng.random() < 0.3:
        first = rng.randint(1, m)
        crashes = [{"call": first + i, "when": rng.choice(["before", "after"])} for i in range(rng.randint(2, 4))]
    print(json.dumps({"kinds": {k: tools[k] for k in sorted({s["tool"] for s in steps})}, "steps": steps, "crashes": crashes}, ensure_ascii=False))
