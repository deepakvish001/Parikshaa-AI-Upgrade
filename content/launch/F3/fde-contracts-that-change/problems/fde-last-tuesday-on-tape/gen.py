import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def body(depth):
    k = rng.choice(["num", "num", "text", "yes", "null"] + (["dict", "dict", "list"] if depth else []))
    if k == "dict":
        d = {x: body(depth - 1) for x in rng.sample(["n", "to", "load", "note"], rng.randint(1, 2))}
        if rng.random() < 0.5:
            d["sent_at"] = rng.randint(1, 3)
        return d
    if k == "list":
        return [body(depth - 1) for _ in range(rng.randint(0, 2))]
    return {"num": rng.choice([0, 1, 58]), "text": rng.choice(["1", "", "खदान"]), "yes": rng.random() < 0.5, "null": None}[k]


def request():
    m = rng.choice(["GET", "GET", "POST", "PUT", "DELETE"] if kind != "book" else ["POST", "POST", "GET"])
    q = {}
    if rng.random() < 0.5:
        q["day"] = rng.choice(["1", "2"])
    if rng.random() < 0.5:
        q["trace"] = "x%d" % rng.randint(1, 9)
    b = None if m in ("GET", "DELETE") else {"rake": body(2), "to": rng.choice(["A", "B"])}
    return {"method": m, "path": rng.choice(["/free", "/rakes"]), "query": q, "body": b}


def twist(v, p):
    """The same request, written another way; now and then not quite the same."""
    if isinstance(v, dict):
        keys = list(v)
        rng.shuffle(keys)
        out = {k: twist(v[k], p) for k in keys}
        for k in ("sent_at", "trace"):
            if k in out:
                out[k] = 77 if rng.random() < 0.7 else twist(out[k], 1)
        if rng.random() < p:
            out["note"] = None
        return out
    if isinstance(v, list):
        return [twist(x, p) for x in (reversed(v) if rng.random() < p else v)]
    if rng.random() < p and kind != "book":
        if v is True or v is False:
            return int(v)
        if v in (0, 1) and v is not None:
            return rng.choice([bool(v), str(v)])
    return v


print(t)
for _ in range(t):
    pool = [request() for _ in range(rng.randint(1, max(1, n // 3)))]
    p = {"mix": 0.05, "types": 0.35, "book": 0, "read": 0}[kind]
    tape = []
    for i in range(rng.randint(0, n)):
        r = rng.choice(pool)
        r = {"method": r["method"], "path": r["path"], "query": twist(r["query"], 0), "body": twist(r["body"], 0)}
        tape.append({"request": r, "answer": {"status": rng.choice([200, 201, 409]), "body": rng.choice([{"free": i}, {"rakes": [{"no": i, "wagons": [i]}]}, [i], None])}})
    calls = []
    for _ in range(rng.randint(0, n)):
        r = rng.choice(pool[:1] if kind == "read" and rng.random() < 0.6 else pool)
        calls.append({"method": r["method"], "path": r["path"], "query": twist(r["query"], p / 2), "body": twist(r["body"], p)})
    ignore = rng.choice([["sent_at", "trace"], ["trace", "sent_at", "lat"], ["sent_at"], []]) if kind == "mix" else ["sent_at", "trace"]
    print(json.dumps({"tape": tape, "ignore": ignore, "calls": calls}))
