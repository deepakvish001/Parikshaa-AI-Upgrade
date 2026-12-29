import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha", "Binu", "Chitra", "D’Souza", "Elango", "Farida"]


def flip(m):
    return "fail" if m == "pass" else "pass"


print(t)
for _ in range(t):
    crew = rng.sample(NAMES, rng.randint(2, 6) if kind != "three" else 3)
    good = rng.choice([0.5, 0.7, 0.9, 1]) if kind != "lazy" else rng.choice([0.85, 0.95])
    slip, off = rng.choice([0, 0.1, 0.2, 0.4]), rng.choice([0, 0.1, 0.2, 0.4])
    lean = rng.choice([None, None, "pass", "fail"])
    notes = []
    for _ in range(n if kind == "full" else rng.randint(0, n)):
        truth = "pass" if rng.random() < good else "fail"
        who = [x for x in crew if rng.random() < (1 if kind == "three" else 0.75)]
        people = {x: flip(truth) if rng.random() < slip else truth for x in who}
        judge = flip(truth) if rng.random() < off else truth
        if lean and rng.random() < 0.3 or kind == "lazy" and rng.random() < 0.9:
            judge = lean or "pass"
        if rng.random() < (0.35 if kind == "gaps" else 0.1):
            judge = None
            if kind == "gaps":
                people = {x: truth for x in who}
        notes.append({"people": people, "judge": judge})
    margin = rng.choice([0, 0, 1, 2, 5, 10, 15])
    if kind in ("edge", "three", "full") and notes:
        eq = al = hi = se = 0
        for x in notes:
            v = list(x["people"].values())
            if x["judge"] is None or len(v) < 2:
                continue
            p = v.count("pass")
            eq += p * (p - 1) // 2 + (len(v) - p) * (len(v) - p - 1) // 2
            al += len(v) * (len(v) - 1) // 2
            hi += v.count(x["judge"])
            se += len(v)
        if al:
            margin = max(0, min(100, (100 * (eq * se - hi * al)) // (al * se) + rng.choice([0, 0, 1])))
    print(json.dumps({"notes": notes, "margin": margin, "least": rng.randint(1, max(1, min(200, len(notes) // 2)))}))
