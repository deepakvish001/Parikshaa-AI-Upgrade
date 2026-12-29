import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
things = ["ledgers", "vouchers", "bills", "tax"]
words = [x + "." + d for x in things for d in ("read", "write")]
odd = ["ledgers.read.totals", "ledgers", "read", "bills.readers", "tax.write.draft", "old.vouchers.read"]
shapes = ["/v1/clients", "/v1/clients/{client}", "/v1/clients/me", "/v1/clients/{client}/ledgers", "/v1/clients/{client}/{book}", "/v1/clients/C7/ledgers", "/v1/vouchers/{id}", "/v1/bills", "/v1/health"]
paths = ["/v1/clients", "/v1/clients/C104", "/v1/clients/me", "/v1/clients/C104/ledgers", "/v1/clients/C7/ledgers", "/v1/clients/C104/bills", "/v1/vouchers/88", "/v1/bills", "/v1/health", "/v1/clients/C104/ledgers/9", "/v2/bills"]
for _ in range(t):
    rules = []
    for _ in range(rng.randint(0 if kind == "mix" else 3, min(40, 3 * n))):
        k = rng.choice([0, 1, 1, 1, 2, 3])
        rules.append({"call": rng.choice(["GET", "GET", "POST"]) + " " + rng.choice(shapes), "needs": rng.sample(words, k)})
    pool = [w for w in words if w.endswith("write")] + odd if kind == "write" else words + odd
    if kind == "odd":
        pool = odd + ["bills.read"]
    granted = " ".join(rng.sample(pool, rng.randint(0, min(5, len(pool)))))
    calls = []
    for _ in range(rng.randint(1, n)):
        call = rng.choice(["GET", "GET", "POST"]) + " " + rng.choice(paths)
        if rng.random() < 0.3:
            call += rng.choice(["?page=2", "?next=/v1/bills", "?from=2026-04-01&to=2026-04-30"])
        calls.append(call)
    print(json.dumps({"rules": rules, "granted": granted, "calls": calls}))
