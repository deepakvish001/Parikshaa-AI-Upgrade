import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)


def story(old, new, extra):
    """The four versions and the full safe plan of a rename."""
    e = list(extra)
    versions = {"4.0": {"reads": [old] + e, "writes": [old] + e}, "4.1": {"reads": [old] + e, "writes": [old, new] + e},
                "4.2": {"reads": [new] + e, "writes": [old, new] + e}, "4.3": {"reads": [new] + e, "writes": [new] + e}}
    plan = [{"do": "add", "column": new}, {"do": "start", "version": "4.1"}, {"do": "stop", "version": "4.0"}, {"do": "fill", "column": new, "from": old},
            {"do": "require", "column": new}, {"do": "start", "version": "4.2"}, {"do": "stop", "version": "4.1"}, {"do": "free", "column": old},
            {"do": "start", "version": "4.3"}, {"do": "stop", "version": "4.2"}, {"do": "drop", "column": old}]
    return versions, plan


for _ in range(t):
    old, new = rng.choice([("zone", "fare_zone"), ("price", "paise"), ("stop_to", "to_code"), ("kind", "ticket_kind")])
    extra = rng.sample(["sold_at", "machine", "count"], rng.randint(0, 2))
    versions, plan = story(old, new, extra)
    columns = {c: rng.random() < 0.8 for c in [old] + extra}
    if kind == "wild":
        plan = []
        for v in ("4.1", "4.2", "4.3"):
            if rng.random() < 0.4:
                versions[v]["reads"] = [c for c in versions[v]["reads"] if rng.random() < 0.7]
    elif kind != "whole":
        for _ in range(rng.randint(1, 2)):
            i = rng.randrange(len(plan))
            move = plan.pop(i)
            if rng.random() < 0.65:
                plan.insert(max(0, min(len(plan), i + rng.choice([-3, -2, -1, 1, 2, 3]))), move)
    size = rng.randint(1, n)
    there, on, steps = set(columns), {"4.0"}, []
    pool = [old, new] + extra
    while len(steps) < size:
        if plan:
            s = plan.pop(0)
        elif kind != "wild" and rng.random() < 0.5:
            break
        else:
            do = rng.choice(["add", "fill", "fill", "require", "free", "start", "start", "stop", "drop"])
            if do in ("start", "stop"):
                s = {"do": do, "version": rng.choice(list(versions))}
            else:
                s = {"do": do, "column": rng.choice(pool[:2] if rng.random() < 0.8 else pool)}
                if do == "fill":
                    s["from"] = rng.choice(pool)
        do, c, v = s["do"], s.get("column"), s.get("version")
        if do == "add" and c in there or do in ("fill", "require", "free", "drop") and c not in there or do == "fill" and (s["from"] not in there or s["from"] == c):
            size -= 1
            continue
        if do == "start" and v in on or do == "stop" and v not in on:
            size -= 1
            continue
        if do == "add":
            there.add(c)
        elif do == "drop":
            there.discard(c)
        elif do == "start":
            on.add(v)
        elif do == "stop":
            on.discard(v)
        steps.append(s)
    print(json.dumps({"columns": columns, "versions": versions, "running": ["4.0"], "plan": steps}))
