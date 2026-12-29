import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Shimla", "Agra", "Nashik", "Kolar"]
T0 = datetime(2026, 12, 28, 18, 0, 0)
def text(s):
    return str(T0 + timedelta(seconds=s))
print(t)
for _ in range(t):
    names = rng.sample(NAMES, rng.randint(1, 4) if kind != "one" else 1)
    drift = {}
    for name in names:
        drift[name] = {"small": lambda: rng.choice([0, -1, 1, -59, 61, -420, 420]), "slow": lambda: -rng.randint(60, 5000), "days": lambda: rng.choice([-86400, 86400 * 3, -86400 * 400])}.get(kind, lambda: rng.randint(-900, 900))()
    visits, now, served = [], 0, {name: None for name in names}
    for _ in range(rng.randint(1, 8)):
        now += rng.choice([1, 60, 600, 3600, rng.randint(1, 9000)])
        name = rng.choice(names)
        if rng.random() < 0.2:
            drift[name] += rng.choice([1, 5, 60])
        served[name] = now + drift[name]
        visits.append({"store": name, "served_at": text(served[name]), "our_now": text(now)})
    stores = {}
    for name in names:
        marks = [v["served_at"] for v in visits if v["store"] == name]
        times = [text(rng.randint(-4000, now) + drift[name]) for _ in range(rng.randint(0, n))]
        times += [m for m in marks if rng.random() < 0.3][:3]
        times = sorted(times)[:30]
        stores[name] = [{"lot": "%s-%d" % (name[0], rng.randint(1, 9)), "bags": rng.randint(0, 300), "changed_at": x} for x in times]
    print(json.dumps({"stores": stores, "visits": visits}))
