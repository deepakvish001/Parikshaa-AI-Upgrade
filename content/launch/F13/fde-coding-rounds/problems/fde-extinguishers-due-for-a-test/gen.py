import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SITES = ["Hosur Road", "Śivājī Nagar", "Ring Road 4", "Airport", "Old Port"]
print(t)
for _ in range(t):
    m = rng.randint(1, n)
    ids = ["E-%d" % i for i in range(1, 2 + rng.randint(0, 5 if n < 20 else 200))]
    def item():
        i = rng.choice(ids)
        v = rng.randint(1, 4 if n < 20 else 1000)
        h = (int(i[2:]) * 7919 + v * 104729 + seed) % 1000
        x = {"id": i, "version": v, "site": SITES[(int(i[2:]) + h // 300) % 5], "test_by": [None, "2026-04-30", "2026-05-01", "2026-05-02", "2025-12-31", "2027-01-01"][h % 6]}
        if h % 5 == 0:
            x["scrapped"] = True
        elif h % 7 == 0:
            x["scrapped"] = False
        return x
    def bad():
        a = {"status": rng.choice([429, 500, 502, 503, 504])}
        if rng.random() < 0.35:
            a["retry_after"] = rng.randint(1, 600)
        return a
    names = ["first"] + ["m%d" % i for i in rng.sample(range(100, 999), m - 1)]
    pages = {}
    for j, name in enumerate(names):
        def good():
            size = 0 if rng.random() < 0.15 else rng.randint(1, 4 if n < 20 else 50)
            return {"status": 200, "items": [item() for _ in range(size)], "next": names[j + 1] if j + 1 < m else None}
        answers = []
        if rng.random() < (0.5 if kind == "busy" else 0.25):
            answers += [bad() for _ in range(rng.choice([1, 2, 3, 3] if kind != "mix" else [1, 2, 3, 4]))]
        if kind == "old" and rng.random() < 0.3:
            answers.append({"status": 410})
            if rng.random() < 0.4:
                answers += [bad() for _ in range(rng.randint(1, 2))]
        if kind == "mix" and rng.random() < 0.06:
            answers.append({"status": rng.choice([401, 403, 404, 501])})
        answers.append(good())
        if kind == "old":
            answers.append(good())
        pages[name] = answers[-8:]
    print(json.dumps({"day": "2026-05-01", "pages": pages}))
