import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
STAFF = ["a.kulkarni", "b.das", "meera", "r.iqbal", "zubin"]
SUPPORT = ["support.1", "support.2"]
CENTRES = ["Hubli", "Gadag"]

def day():
    return "2026-11-%02d" % rng.randint(1, 5)

def when():
    return day() + " " + rng.choice(["00:00", "09:14", "09:15", "12:30", "18:05", "23:59"])

print(t)
for _ in range(t):
    reports = []
    people = ["LP-1", "LP-2", "LP-10"]
    for i in range(rng.randint(1, max(2, min(60, n)))):
        reports.append({"id": "R%d" % (100 + i), "patient": rng.choice(people), "centre": rng.choice(CENTRES), "made": when()})
    events = []
    for _ in range(rng.randint(0 if n < 9 else n // 2, n)):
        at = when()
        ready = [r["id"] for r in reports if r["made"] <= at]
        act = rng.choice(["export", "export", "open"] if kind == "export" else ["search", "search", "open"] if kind == "search" else ["open", "print", "search", "export", "login", "amend"])
        e = {"at": at, "staff": rng.choice(STAFF), "act": act}
        if act in ("open", "print"):
            e["report"] = rng.choice(ready) if ready and rng.random() < 0.93 else "R999"
        elif act == "search":
            e["shown"] = rng.sample(ready, min(len(ready), rng.randint(0, 6)))
        elif act == "export":
            a, b = day(), day()
            e["centre"], e["first"], e["last"] = rng.choice(CENTRES), min(a, b), max(a, b) if rng.random() < 0.6 else min(a, b)
        elif act == "amend" and ready:
            e["report"] = rng.choice(ready)
        r = rng.random()
        if r < (0.45 if kind == "support" else 0.12):
            e["by"] = rng.choice(SUPPORT)
        elif r < 0.6 and kind == "support" or r < 0.2:
            e["by"] = None
        if rng.random() < 0.15:
            e["refused"] = True
        elif rng.random() < 0.1:
            e["refused"] = False
        events.append(e)
    a, b = when(), when()
    if rng.random() < 0.6:
        a, b = "2026-11-01 00:00", "2026-11-05 23:59"
    print(json.dumps({"patient": rng.choice(people), "since": min(a, b), "until": max(a, b), "reports": reports, "events": events}))
