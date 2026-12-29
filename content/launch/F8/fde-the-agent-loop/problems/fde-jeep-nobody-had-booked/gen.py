import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["Bus to Kaza", "Jeep to Chandratal", "Camp", "Hotel in Tabo", "घर वापसी बस", "Guide", "Key monastery", "Lunch"]
print(t)
for _ in range(t):
    parts = rng.sample(names, rng.randint(1, 3 if n < 30 else 8))
    trace, code = [], 10
    for _ in range(rng.randint(0, n)):
        if rng.random() < 0.2:
            trace.append({"from": "model", "text": rng.choice(["Now I will book the %s.", "I have booked the %s!"]) % rng.choice(parts)})
            continue
        did = rng.choice(["search", "hold", "book", "cancel"] if kind != "failing" else ["search", "hold", "book", "book"])
        ok = rng.random() < (0.35 if kind == "failing" else 0.6)
        e = {"from": "tool", "part": rng.choice(parts), "did": did, "ok": ok}
        code += 1
        if not ok:
            e["error"] = rng.choice(["sold out", "road closed", "no answer from the owner", "too many people"])
        elif did in ("hold", "book"):
            e["ref"] = "R-%d" % code
            if did == "hold":
                e["until"] = "%02d:00" % rng.randint(9, 21)
        trace.append(e)
    print(json.dumps({"parts": parts, "trace": trace}, ensure_ascii=False))
