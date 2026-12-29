import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["planner", "visa", "flights", "money", "hotels", "परिवहन"]
keys = ["country", "from", "people", "visa_ready"]
print(t)
for _ in range(t):
    here = rng.sample(names, rng.randint(1, 3 if kind != "wide" else 6))
    desks = {}
    for d in here:
        replies = []
        for _ in range(rng.randint(1, n)):
            facts = {}
            for k in keys:
                if rng.random() < (0.12 if kind == "round" else 0.3):
                    facts[k] = rng.choice(["Oman", "10 May", 4, "no"][:2] + [None, 4])
            if rng.random() < (0.06 if kind != "short" else 0.2):
                replies.append({"answer": "Done by " + d})
            else:
                others = [x for x in here if x != d]
                to = "bank" if rng.random() < 0.03 else rng.choice(others) if others and rng.random() < 0.95 else d
                replies.append({"to": to, "facts": facts, "note": rng.choice(["Dates are missing", "Visa first", "Please check", ""])})
        desks[d] = replies
    most = rng.choice([0, 1, 2, 3, 5, 20]) if kind != "round" else 20
    print(json.dumps({"start": rng.choice(here), "request": "Trip to Oman", "most": most, "desks": desks}, ensure_ascii=False))
