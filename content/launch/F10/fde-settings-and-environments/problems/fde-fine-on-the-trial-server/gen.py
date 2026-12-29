import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TOP = ["lab", "label", "sms", "sms_on", "db", "screen", "mail", "la"]
LOW = ["host", "port", "size", "on", "account", "wait_seconds", "wards", "db"]
def val():
    r = rng.random()
    if kind == "types" or r < 0.4:
        return rng.choice([1, True, "1", 0, False, "0", None, "", "true", "null"])
    if r < 0.55:
        return rng.sample([1, 2, True, "ICU", "OPD", "1"], rng.randint(0, 3))
    return rng.choice([5, 30, "10.2.0.%d" % rng.randint(1, 5), "आपात", "trial", "live"])
def section(depth, size):
    d = {}
    for x in rng.sample(TOP if depth == 0 else LOW, size):
        if depth < 3 and rng.random() < (0.6 if depth == 0 else 0.2):
            d[x] = section(depth + 1, rng.randint(1, 3 if depth else 4))
        else:
            d[x] = val()
    return d
def change(d, depth):
    out = {}
    for k, v in d.items():
        r = rng.random()
        if r < 0.12:
            continue
        if isinstance(v, dict):
            out[k] = val() if r > 0.95 else change(v, depth + 1)
            if out[k] == {}:
                del out[k]
        else:
            out[k] = {"host": val()} if r > 0.95 and depth < 3 else val() if r < (0.7 if kind == "types" else 0.4) else v
    if rng.random() < 0.3:
        out.setdefault("extra", val())
    return out
def paths(d, before):
    for k, v in d.items():
        yield before + k
        if isinstance(v, dict):
            yield from paths(v, before + k + ".")
def flat(d):
    return sum(flat(v) if isinstance(v, dict) else 1 for v in d.values())
print(t)
for _ in range(t):
    while True:
        a = section(0, rng.randint(1, min(n, 8)))
        b = change(a, 0)
        if rng.random() < 0.5:
            a, b = b, a
        if flat(a) <= 40 and flat(b) <= 40:
            break
    every = sorted(set(paths(a, "")) | set(paths(b, "")) | {"lab", "la", "sms"})
    few = lambda: rng.sample(every, min(len(every), rng.randint(0, 3 if kind != "lists" else 7)))
    print(json.dumps({"trial": a, "live": b, "may_differ": few(), "must_differ": few()}, ensure_ascii=False))
