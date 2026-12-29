import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
ids = ["C1", "C10", "C104", "C11", "C2", "c2", "C20", "C7", "C70"]
names = ["Sharma Traders", "Sharma Traders", "Nāgpur Tyres", "Kavita Stationers", "Lotus Cement"]
for _ in range(t):
    k = rng.randint(1, 5)
    clients = [{"id": i, "name": rng.choice(names)} for i in rng.sample(ids, k)]
    own = [c["id"] for c in clients]
    needs = {"/cash-book": "read", "/bills": "read", "/vouchers": "write", "/tax": "tax"}
    opens = {i: rng.choice(own + ["C900"]) for i in own if rng.random() < (0.4 if kind == "strange" else 0.08)}
    mixed = {p: rng.choice(own + ["C900"]) for p in needs if rng.random() < (0.35 if kind == "strange" else 0.06)}
    life = rng.choice([30, 60, 61, 100, 600]) if kind == "short" else rng.choice([300, 900, 3600])
    at, events, busy = 0, [], rng.sample(range(k), min(k, rng.randint(1, 3)))
    for _ in range(rng.randint(1, n)):
        at += rng.choice([0, 0, 1, 5, 40, 240, max(0, life - 60), max(0, life - 61)] if rng.random() < 0.5 else [0, 1, 2])
        at = min(at, 100000)
        r, c = rng.random(), rng.choice(busy)
        rare = 0.3 if kind == "trouble" else 0.12
        if r < rare:
            events.append({"at": at, "do": rng.choice(["drop", "drop", "leave", "leave", "gone", "lock"]), "client": c})
        else:
            path = rng.choice(list(needs)) if rng.random() < 0.95 else "/photos"
            scope = needs.get(path, "read") if rng.random() < 0.88 else rng.choice(["read", "write", "tax"])
            events.append({"at": at, "do": "fetch", "client": c, "scope": scope, "path": path})
    print(json.dumps({"clients": clients, "life": life, "needs": needs, "opens": opens, "mixed": mixed, "events": events}))
