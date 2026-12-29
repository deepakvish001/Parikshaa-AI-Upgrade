import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    shelf = ["C%03d" % i for i in rng.sample(range(1, 999), 40 if kind == "large" else rng.randint(6, 14))]
    langs = rng.sample(["hi", "en", "mr", "ta"], rng.randint(1, 4))
    k = rng.randint(1, 30 if kind == "large" else 4)
    longest = 30 if kind == "large" else 7
    qs, before, after = [], {}, {}
    for i in range(rng.randint(n // 2 if kind == "large" else 0, n)):
        name = "Q%d" % (i + 1)
        needs = []
        for _ in range(0 if rng.random() < 0.25 else rng.randint(1, 5 if kind == "large" else 3)):
            needs.append(rng.sample(shelf, rng.randint(1, 4 if kind == "copies" else 2)))
        qs.append({"id": name, "lang": rng.choice(langs), "needs": needs})
        for run in (before, after):
            if rng.random() < (0.25 if kind == "failed" else 0.07):
                continue
            got = rng.sample(shelf, rng.randint(0, min(longest, len(shelf))))
            if needs and rng.random() < 0.5:
                lucky = rng.choice(rng.choice(needs))
                got = [c for c in got if c != lucky]
                got.insert(rng.randint(0, min(k + 1, len(got))), lucky)
            if not needs and rng.random() < 0.4:
                got = []
            run[name] = got[:30]
    print(json.dumps({"questions": qs, "before": before, "after": after, "k": k}))
