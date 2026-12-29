import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GROUPS = ["@mill-team", "@union-team", "@tax", "@appeals", "@interns"]
TIMES = ["2026-03-02T%02d:%02d" % (h, m) for h in (9, 11, 12, 13) for m in (0, 5)] + ["2026-02-27T18:00", "2026-03-31T18:00"]
print(t)
for _ in range(t):
    who = rng.choice(["rohan", "kavita", "sören"])
    now = rng.choice(TIMES[2:7])
    members = []
    for _ in range(rng.randint(0, 40 if kind == "full" else 6)):
        a, b = sorted(rng.sample(TIMES, 2))
        if rng.random() < 0.35:
            b = now if a < now else b
        members.append({"person": who if rng.random() < 0.8 else "farida", "group": rng.choice(GROUPS), "from": a, "to": None if rng.random() < 0.3 else b})
    files = {}
    for i in range(1, n + 1):
        few = rng.sample(GROUPS, rng.randint(1, 4 if kind == "long" else 2))
        if rng.random() < (0.5 if kind == "long" else 0.2):
            few.append(who)
        if rng.random() > 0.08:
            files["F-%d" % i] = few
    ids = ["F-%d" % i for i in range(1, n + 1)]
    turns = []
    for k in range(rng.randint(0, 30 if kind == "full" else 6)):
        turns.append({"n": k + 1, "sources": rng.sample(ids, min(n, rng.choice([0, 1, 1, 2]))) if ids else []})
    mine = sorted({r["group"] for r in members if r["person"] == who})
    login = rng.sample(mine, rng.randint(0, len(mine)))
    chat = {"person": who, "login_groups": login, "turns": turns}
    print(json.dumps({"chat": chat, "now": now, "members": members, "files": files, "found": rng.sample(ids, rng.randint(0, min(n, 10)))}, ensure_ascii=False))
