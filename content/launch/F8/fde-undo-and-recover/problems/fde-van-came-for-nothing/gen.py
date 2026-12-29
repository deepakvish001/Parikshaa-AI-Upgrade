import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TOOLS = [("hold_item", "release_item"), ("book_van", "cancel_van"), ("book_lift", "cancel_lift"), ("send_time", "send_sorry"), ("book_helper", "cancel_helper"), ("read_order", None), ("check_stock", None)]
THINGS = ["sofa S-4", "table T-9", "bed B-2", "Tue 10-12", "Wed 16-18", "R-310", "R-311", "Ravi", "Zoë", "gate 2"]
WHY = ["no van free", "the lift is taken", "not in stock", "number is wrong"]
print(t)
for _ in range(t):
    k = rng.randint(0, n)
    if kind == "same":
        pool = rng.sample(TOOLS[:5], 2)
    elif kind == "reads":
        pool = TOOLS[4:]
    else:
        pool = TOOLS
    steps = []
    for i in range(k):
        tool, undo = rng.choice(pool)
        steps.append({"tool": tool, "arg": rng.choice(THINGS), "undo": undo})
    refuse = []
    if steps and rng.random() < (0.95 if kind in ("late", "same") else 0.7):
        for _ in range(rng.randint(1, 3)):
            s = steps[-1] if kind == "late" and not refuse else rng.choice(steps)
            if all((r["tool"], r["arg"]) != (s["tool"], s["arg"]) for r in refuse):
                refuse.append({"tool": s["tool"], "arg": s["arg"], "why": rng.choice(WHY)})
            if kind == "late":
                break
    print(json.dumps({"steps": steps, "refuse": refuse}))
