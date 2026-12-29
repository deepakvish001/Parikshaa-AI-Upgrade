import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json, zlib
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    percent = rng.choice([0, 100]) if rng.random() < 0.25 else rng.randint(1, 60)
    slow = rng.choice([500, 1000, 3000])
    pool = ["rq-%d" % rng.randint(1, 999) for _ in range(rng.randint(1, 2 + n // 6))]
    if kind == "edge":
        near = [i for i in ("rq-%d" % k for k in range(1, 2000)) if zlib.crc32(i.encode()) % 100 in (percent - 1, percent)]
        pool = rng.sample(near, 3) if len(near) >= 3 else pool
    lines, k = [], 0
    for _ in range(rng.randint(0 if n < 9 else n // 2, n)):
        k += rng.choice([1, 1, 1, 2, 5])
        r = rng.random()
        bad = 0.16 if kind == "errors" else 0.04
        level = "error" if r < bad else "warn" if r < bad + 0.05 else "debug" if r < 0.45 else "info"
        if rng.random() < (0.3 if kind == "noid" else 0.08):
            lines.append({"n": k, "id": None, "level": level, "event": rng.choice(["start", "config", "tick"])})
            continue
        rid = rng.choice(pool)
        if rng.random() < 0.3:
            ms = rng.choice([slow - 1, slow, slow + 1]) if rng.random() < (0.5 if kind == "edge" else 0.2) else rng.randint(1, slow - 1)
            lines.append({"n": k, "id": rid, "level": level if r < 0.3 else "info", "event": "end", "ms": ms})
        else:
            lines.append({"n": k, "id": rid, "level": level, "event": rng.choice(["book", "query", "machine", "sms"])})
    print(json.dumps({"percent": percent, "slow_ms": slow, "lines": lines}))
