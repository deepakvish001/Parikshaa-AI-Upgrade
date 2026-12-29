import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PROBLEMS = ["age: not a number", "class: empty", "name: has digits", "phone: empty", "village: not known", "dob: in the future"]
print(t)
for _ in range(t):
    rows = rng.randint(1, n)
    if kind != "big" and rng.random() < 0.04:
        rows = 0
    hold = rng.choice([0, 2, 5, 10, 20])
    reject = rng.choice([hold, 25, 30, 50, 100])
    reject = max(hold, reject)
    same = rng.choice([10, 20, 40, 60, 100])
    few = rng.choice([0, 0, 1, 2, 3])
    levels = {p: rng.choice(["error", "warning", "warning"]) for p in PROBLEMS}
    out = []
    def put(p, count, level=None):
        for r in rng.sample(range(2, rows + 2), max(0, min(rows, count, 300))):
            out.append({"row": r, "level": level or levels[p], "problem": p})
            if rng.random() < (0.5 if kind == "twice" else 0.08):
                out.append(dict(out[-1]))
    if rows and kind == "edge":
        limit = rng.choice([hold, reject, same])
        near = limit * rows // 100 + rng.choice([0, 0, 1, 1, -1])
        if limit == same:
            p, q = rng.sample(PROBLEMS, 2)
            put(p, near)
            if rng.random() < 0.6:
                put(q, near)
        else:
            put(rng.choice(PROBLEMS), near, "error")
    elif rows:
        for p in rng.sample(PROBLEMS, rng.randint(0, 4)):
            top = rng.choice([1, 2, 4, max(1, rows // 10), max(1, rows // 3), rows])
            put(p, rng.randint(0, top))
    rng.shuffle(out)
    print(json.dumps({"rows": rows, "findings": out[:1000], "limits": {"few": few, "reject": reject, "same": same, "hold": hold}}))
