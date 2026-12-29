import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json


def text(n):
    return "%02d:%02d:%02d" % (n // 3600, n // 60 % 60, n % 60)


seed, t, n, kind = A[0], A[1], A[2], A[3]
CODES = ["E%d" % k for k in (7, 10, 42, 43)] + ["LIMIT", "PRICE"]
print(t)
for _ in range(t):
    base = 9 * 3600 + 900
    span = 40 if n < 100 else 3000
    names = ["gw%d" % (k + 1) for k in range(rng.randint(1, 4 if n < 100 else 8))]
    servers = {}
    for k, name in enumerate(names):
        servers[name] = None if rng.random() < 0.15 else text(base + span // 4 + k * span // 12 + rng.randint(0, 3))
    if kind == "none":
        when = rng.choice([None, "09:00:00"])
        servers = {name: when for name in names}
    codes = rng.sample(CODES, rng.randint(1, 4))
    size = rng.randint(0, n) if n < 1000 else n
    # exact doubling: a small pattern repeated
    rows = []
    if kind == "twice":
        name = names[0]
        servers[name] = text(base + span // 2)
        for q in names[1:]:
            servers[q] = None
        m = rng.randint(1, 3)
        b, total, times = m, m * rng.randint(3, 5), rng.randint(1, 3)
        a = 2 * m * times + rng.choice([0, 0, 1])
        total_after = max(a, total * times)
        for i in range(total):
            rows.append({"at": text(base + rng.randint(0, span // 2 - 1)), "server": name, "code": codes[0] if i < b else None})
        for i in range(total_after):
            rows.append({"at": text(base + span // 2 + rng.randint(0, span // 2)), "server": name, "code": codes[0] if i < a else None})
    else:
        while len(rows) < size:
            at = base + rng.randint(0, span)
            if rng.random() < 0.6:
                at = base + rng.randint(span // 4, span)
            name = rng.choice(names)
            new = servers[name] is not None and text(at) >= servers[name]
            p = {"mix": 0.35, "new": 0.25, "none": 0.4, "rush": 0.3}.get(kind, 0.3)
            code = rng.choice(codes) if rng.random() < p else None
            if kind == "new" and new and rng.random() < 0.25:
                code = codes[0]
            rows.append({"at": text(at), "server": name, "code": code})
    rng.shuffle(rows)
    print(json.dumps({"servers": servers, "requests": rows, "least": rng.randint(1, 3) if n < 100 else rng.randint(1, 100)}))
