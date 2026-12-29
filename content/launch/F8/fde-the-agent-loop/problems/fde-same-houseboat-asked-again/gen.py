import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
def shuffled(x):
    if isinstance(x, dict):
        items = [(k, shuffled(v)) for k, v in x.items()]
        rng.shuffle(items)
        return dict(items)
    return [shuffled(v) for v in x] if isinstance(x, list) else x
base = [
    ("search_boats", {"place": "Alappuzha", "nights": 1, "ac": True}),
    ("search_boats", {"place": "Alappuzha", "nights": 1, "ac": 1}),
    ("search_boats", {"place": "Alappuzha", "nights": "1", "ac": True}),
    ("search_boats", {"place": "Kumarakom", "who": {"adults": 2, "children": [4, 9]}}),
    ("search_boats", {"place": "Kumarakom", "who": {"adults": 2, "children": [9, 4]}}),
    ("price", {"boat": "B-7"}), ("price", {"boat": "B-7", "food": None}), ("weather", {}),
    ("hold_boat", {"boat": "B-7", "nights": 1}), ("hold_boat", {"boat": "B-8", "nights": 1}), ("send_mail", {"to": "Zoë"}),
]
print(t)
for _ in range(t):
    pool = rng.sample(base, rng.randint(1, 3 if kind != "wide" else 8))
    if kind == "holds":
        pool = rng.sample(base[:8], 2) + [base[8]] + ([base[9]] if rng.random() < 0.5 else [])
    calls = []
    for i in range(rng.randint(0, n)):
        tool, args = pool[i % len(pool)] if kind == "round" else rng.choice(pool)
        calls.append({"tool": tool, "args": shuffled(args)})
    changing = rng.choice([["hold_boat"], ["hold_boat", "send_mail"], ["hold_boat"], []])
    print(json.dumps({"calls": calls, "changing": changing, "limit": rng.choice([1, 2, 2, 3, 5]) if kind != "wide" else 5}, ensure_ascii=False))
