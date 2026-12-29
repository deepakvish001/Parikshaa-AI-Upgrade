import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
fields = ["booking_id", "guest_id", "bill_id", "room_id"]
def some_id():
    return rng.choice(["BK-2", "BK-20", "BK-204", "BK-2043", "G-7", "G-70", "204", "B12", "bk-204", "BK-9", "X-BK-2"])
def record(depth):
    r = {}
    for f in rng.sample(fields, rng.randint(1, 3)):
        r[f] = some_id() if rng.random() < 0.88 else rng.choice([None, 204, 7])
    if rng.random() < 0.4:
        r["name"] = rng.choice(["Asha", "BK-204", "Zoë"])
    if depth > 0 and rng.random() < (0.9 if kind == "deep" else 0.4):
        inner = record(depth - 1)
        r[rng.choice(["booking", "guest", "stay"])] = rng.choice([inner, [inner], [[inner], record(0)]])
    return r
says = ["Please put the dinner on my room", "My booking is %s.", "(%s)", "%s, thanks", "booking%s please", "is it %s or %s?", "नमस्ते %s है", "%s/2", "_%s_", "It is not %s-A"]
for _ in range(t):
    args = {f: some_id() for f in rng.sample(fields, rng.randint(1, 3))}
    if rng.random() < 0.5:
        args["amount"] = 45000
    if rng.random() < 0.2:
        args["note"] = "BK-204"
    history = []
    for _ in range(rng.randint(0, n)):
        p = rng.random()
        if p < 0.3 or kind == "talk" and p < 0.7:
            s = rng.choice(says)
            ids = [rng.choice([some_id(), some_id(), rng.choice([v for v in args.values() if isinstance(v, str)])]) for _ in range(s.count("%s"))]
            if rng.random() < 0.3:
                ids = [x.swapcase() for x in ids]
            history.append({"from": "guest", "text": s % tuple(ids)})
        elif p < 0.5:
            if rng.random() < 0.5:
                history.append({"from": "model", "text": "I will use %s." % some_id()})
            else:
                history.append({"from": "model", "tool": "get_booking", "args": {f: some_id() if rng.random() < 0.5 or not isinstance(args.get(f), str) else args[f] for f in rng.sample(fields, 2)}})
        else:
            ok = rng.random() < (0.35 if kind == "failed" else 0.75)
            data = record(3 if kind == "deep" else 1)
            if not ok:
                data = {"error": "not found", **{f: args[f] for f in args if f.endswith("_id") and rng.random() < 0.7}}
            history.append({"from": "tool", "ok": ok, "data": rng.choice([data, [data], {"rows": [data, record(0)]}]) if rng.random() < 0.95 else rng.choice([None, [], "BK-204", 3])})
    print(json.dumps({"history": history, "args": args}, ensure_ascii=False))
