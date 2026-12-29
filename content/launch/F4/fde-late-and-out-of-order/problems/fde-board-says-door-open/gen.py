import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["TN-07", "KA-51", "MH-43", "GJ-01", "KL-08", "ठंडी-1"]
print(t)
for _ in range(t):
    messages = []
    for truck in rng.sample(names, rng.randint(1, 3 if n < 20 else 6)):
        boot, k = rng.randint(0, 12), rng.choice([1, 8, 97, 998, 40000])
        own = []
        for _ in range(rng.randint(1, max(1, n // 3))):
            own.append({"truck": truck, "boot": boot, "n": k, "door": rng.choice(["open", "shut"]),
                        "temp": None if rng.random() < 0.2 else rng.randint(-25, 12)})
            if rng.random() < (0.4 if kind == "restart" else 0.1):
                boot, k = boot + 1, 1
            else:
                k += rng.choice([1, 1, 1, 3])
        own += [dict(m) for m in own if rng.random() < (0.5 if kind == "again" else 0.1)]
        messages += own
    if kind != "calm":
        reach = 3 if kind == "near" else len(messages)
        spot = {id(m): i + rng.uniform(0, reach) for i, m in enumerate(messages)}
        messages.sort(key=lambda m: spot[id(m)])
    if rng.random() < 0.05:
        messages = []
    print(json.dumps({"messages": messages[:500]}))
