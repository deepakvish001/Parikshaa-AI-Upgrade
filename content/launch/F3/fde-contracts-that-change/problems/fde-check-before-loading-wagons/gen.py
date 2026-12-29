import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["no", "kg", "rake", "sealed", "load", "stops", "at", "note"]


def make_schema(depth):
    k = rng.choice(["text", "whole", "yesno"] if depth == 0 else ["text", "whole", "yesno", "list", "object", "object"])
    s = {"type": k}
    if k == "list":
        s["items"] = make_schema(depth - 1)
    if k == "object":
        s["fields"] = {x: make_schema(depth - 1) for x in rng.sample(NAMES, rng.randint(1, 4))}
        for f in s["fields"].values():
            if rng.random() < 0.35:
                f["optional"] = True
    if rng.random() < 0.3:
        s["nullable"] = True
    return s


def simple(k):
    return {"text": rng.choice(["", "BX-1", "गोदाम", "12"]), "whole": rng.choice([0, 1, 58200]), "yesno": rng.random() < 0.5, "list": [], "object": {}}[k]


def make(s, p):
    if rng.random() < p:
        way = rng.choice(["null", "type"] if kind != "bool" else ["type"])
        if way == "null":
            return None
        if kind == "bool" and s["type"] in ("whole", "yesno"):
            return simple("yesno" if s["type"] == "whole" else "whole")
        return simple(rng.choice([k for k in ("text", "whole", "yesno", "list", "object") if k != s["type"]]))
    if s["type"] == "list":
        return [make(s["items"], p) for _ in range(rng.randint(0, n))]
    if s["type"] == "object":
        out = {}
        for x, f in s["fields"].items():
            if rng.random() < (0.35 if kind == "gaps" else p):
                if rng.random() < 0.5:
                    out[x] = None
                continue
            out[x] = make(f, p)
        if rng.random() < 0.4:
            out[rng.choice(["speed", "zone"])] = rng.choice([1, None, "x"])
        return out
    return simple(s["type"])


print(t)
for _ in range(t):
    while True:
        inner = {x: make_schema(1) for x in rng.sample(NAMES, rng.randint(2, 5))}
        for f in inner.values():
            if rng.random() < 0.35:
                f["optional"] = True
        schema = {"type": "object", "fields": {"rake": make_schema(0), "wagons": {"type": "list", "items": {"type": "object", "fields": inner}}}}
        if rng.random() < 0.15:
            schema = make_schema(3)
        answer = make(schema, {"mix": 0.08, "gaps": 0.03, "bool": 0.15, "clean": 0}[kind])
        case = json.dumps({"schema": schema, "answer": answer})
        if len(case) < 4000:
            break
    print(case)
