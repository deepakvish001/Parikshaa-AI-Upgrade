import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
PLACES = [("Salem", 330), ("Muscat", 240), ("Kathmandu", 345), ("Erode", 330), ("Toronto", -300), ("Apia", 780), ("मदुरै", 330), ("Accra", 0)]
D, M = "%Y-%m-%d", "%Y-%m-%d %H:%M"
print(t)
for _ in range(t):
    name, offset = rng.choice(PLACES)
    base = datetime(rng.randint(2021, 2034), rng.choice([1, 2, 3, 4, 12]), 1)
    day = lambda lo, hi: (base + timedelta(days=rng.randint(lo, hi))).strftime(D)
    others = [p[0] for p in PLACES if p[0] != name]
    flag = {"force": {}, "only": None, "from": base.strftime(D), "own_from": {}, "until": None}
    if rng.random() < 0.08:
        flag["from"] = None
    if rng.random() < (0.9 if kind == "until" else 0.45):
        flag["until"] = day(-2, 3) if rng.random() < 0.6 else day(0, n)
    if rng.random() < 0.35:
        flag["own_from"][name] = rng.choice([day(-3, 4), day(-3, 4), None])
    if rng.random() < 0.3:
        flag["own_from"][rng.choice(others)] = day(-3, 4)
    if rng.random() < (0.5 if kind == "force" else 0.1):
        flag["force"][name] = rng.random() < 0.4
    if rng.random() < 0.2:
        flag["force"][rng.choice(others)] = rng.random() < 0.5
    if rng.random() < 0.3:
        flag["only"] = rng.sample(others, rng.randint(0, 3)) + ([name] if rng.random() < 0.7 else [])
    if kind == "edge" or rng.random() < 0.5:
        turn = rng.choice([d for d in (flag["from"], flag["own_from"].get(name), flag["until"]) if d] or [base.strftime(D)])
        now = datetime.strptime(turn, D) + timedelta(days=rng.choice([0, 0, 1])) - timedelta(minutes=rng.choice([offset, offset, 0]) + rng.choice([-1, 0, 0, 1]))
    else:
        now = base + timedelta(minutes=rng.randint(-6 * 1440, (n + 3) * 1440))
    print(json.dumps({"flag": flag, "hospital": {"name": name, "offset": offset}, "now": now.strftime(M)}, ensure_ascii=False))
