import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PEOPLE = ["ira", "bala", "chitra", "dev", "esha", "françois", "gopal", "hema"] + (["clerk %d" % i for i in range(40)] if n > 50 else [])
print(t)
for _ in range(t):
    file, rev = "F-88", rng.randint(1, 5)
    size = n if n > 50 else rng.randint(1, n)
    lost_share = {"lost": 0.35, "chain": 0.05}.get(kind, 0.12)

    def when(k):
        # few different minutes, so that equal times come up
        m = k * 7 // (1 if n > 50 else 3)
        return "2026-03-%02dT%02d:%02d" % (2 + m // 1440, m // 60 % 24, m % 60)

    trail, ids = [], []
    names = ["N%d" % i for i in rng.sample(range(1, 3 * size + 5), size)]
    for k in range(size):
        x = rng.random()
        who = rng.choice(PEOPLE)
        if x < (0.05 if kind == "chain" else 0.18):
            trail.append({"kind": "open", "at": when(k), "who": who, "file": rng.choice([file, file, "F-8", "F-12"]), "rev": max(1, rev + rng.randint(-2, 2))})
        elif x < (0.8 if kind == "chain" else 0.65):
            used = [ids[-1]] if kind == "chain" and ids else rng.sample(ids, min(len(ids), rng.choice([0, 0, 1, 1, 2, 3])))
            sources = [[rng.choice(["F-12", "F-8", "F-30"]), rng.randint(1, 9)] for _ in range(rng.randint(0, 2))]
            if rng.random() < (1.5 / size if kind == "chain" or n > 50 else 0.2):
                sources.append([file, max(1, rev + rng.randint(-1, 2))])
            found = sorted({s[0] for s in sources} | ({file} if rng.random() < 0.25 else set()))
            line = {"kind": "answer", "at": when(k), "who": who, "id": names[k], "found": found, "sources": sources, "used": used}
            ids.append(names[k])
            if rng.random() >= lost_share:
                trail.append(line)
        elif ids:
            trail.append({"kind": "pass", "at": when(k), "who": who, "id": rng.choice(ids)})
    for x in list(trail):
        if rng.random() < 0.08 and len(trail) < 300:
            trail.append(dict(x))
    rng.shuffle(trail)
    print(json.dumps({"file": file, "rev": rev, "trail": trail}, ensure_ascii=False))
