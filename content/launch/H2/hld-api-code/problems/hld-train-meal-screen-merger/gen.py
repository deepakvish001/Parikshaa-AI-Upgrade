import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json

seed, n, top, kind = A[0], A[1], A[2], A[3]
base = {"trip": ["station", "coach", "delay"], "kitchen": ["dishes", "code", "rating"], "offers": ["best", "count", "ends"]}
print(n)
for _ in range(n):
    names = rng.sample(sorted(base), rng.choice([1, 2, 3, 3]) if kind != "chain" else 3)
    needs = {}
    for i in range(1, len(names)):
        if rng.random() < (0.95 if kind == "chain" else 0.6):
            giver = names[i - 1] if kind == "chain" else rng.choice(names[:i])
            needs[names[i]] = f"{giver}.{rng.choice(base[giver])}"
    all_fields = [f"{s}.{f}" for s in names for f in base[s]]
    fields = rng.sample(all_fields, rng.randint(1, len(all_fields)))
    if len(names) > 1 and rng.random() < 0.35:
        # Only the last service is on the screen: its givers are needed and not shown.
        fields = [f for f in all_fields if f.startswith(names[-1] + ".")][:rng.randint(1, 3)]
    step = max(1, top // 10)
    services = {}
    for s in sorted(names):
        data = {f: rng.choice([rng.randint(0, 99), rng.choice(["Nagpur", "Itarsi", "thali", "poha"])]) for f in base[s]}
        services[s] = {"ms": step * rng.randint(1, 6), "data": None if rng.random() < 0.15 else data}
    deadline = step * rng.randint(3, 10)
    needs = {k: needs[k] for k in sorted(needs)}
    print(json.dumps({"fields": fields, "needs": needs, "deadline": deadline, "services": services}, separators=(",", ":")))
