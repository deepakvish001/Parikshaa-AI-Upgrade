import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, kind = A[0], A[1], A[2]
print(t)
TEXTS = ["Wagon not found", "Siding is full until 6", "स्टेशन बंद है", " Try after 10 minutes "]
BLANK = ["", " ", None, 7, "missing"]


def put(o, name, good, p):
    v = rng.choice(BLANK) if rng.random() < p else rng.choice(good)
    if v != "missing":
        o[name] = v


for _ in range(t):
    p = 0.5 if kind == "blank" else 0.2
    form = rng.choice({"mix": ["object", "fields", "text", "ok", "good", "page", "other"], "good": ["good", "good", "ok", "other"], "blank": ["object", "text", "ok"], "both": ["both"]}[kind])
    status = rng.choice([200, 200, 201, 299, 300, 400, 404, 409, 422, 429, 500, 501, 502, 503, 504])
    if form in ("good", "ok") and rng.random() < 0.6:
        status = 200
    o = {}
    if form == "object" or form == "both" and rng.random() < 0.4:
        o["error"] = {}
        put(o["error"], "code", ["NO_WAGON", "SIDING_FULL", "E17"], p)
        put(o["error"], "message", TEXTS, p)
    if form == "fields" or form == "both" and rng.random() < 0.5:
        o["errors"] = [{"field": rng.choice(["from", "to", "wagons"]), "reason": rng.choice(["is empty", "must be 1 to 58", "unknown station"])} for _ in range(rng.randint(1, 3))]
    if form == "text" or form == "both" and "error" not in o and rng.random() < 0.6:
        put(o, "error", TEXTS, p)
    if form == "ok" or form == "both" and rng.random() < 0.6:
        o["ok"] = False if rng.random() < 0.7 else rng.choice([True, None, 0])
        put(o, "reason", TEXTS, p)
    if form == "good":
        o = {"wagons": [{"no": "BX-1"}]}
        if rng.random() < 0.6:
            o["error"] = None
        if rng.random() < 0.6:
            o["errors"] = []
        if rng.random() < 0.4:
            o["ok"] = True
    body = json.dumps(o, ensure_ascii=False)
    if form == "page":
        body = rng.choice(["<html><h1>502 Bad Gateway</h1></html>", "", "upstream timed out", '{"error": {"code": "NO_WA'])
    if form == "other":
        body = rng.choice(["[]", '["error"]', "null", '"error"', "0", "false", "{}"])
    print(json.dumps({"status": status, "body": body}))
