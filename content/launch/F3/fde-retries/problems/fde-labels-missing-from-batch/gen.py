import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    count = rng.randint(0 if kind == "mix" else 1, n)
    refs = [rng.choice(["P", "K-", "बर्तन-"]) + str(i + 1) for i in range(count)]
    if refs and rng.random() < 0.5:
        for _ in range(rng.randint(1, 1 + count // 6)):
            refs.insert(rng.randint(0, len(refs)), rng.choice(refs))
    rounds = rng.randint(1, 5)
    parts = {}
    for r in sorted(set(refs)):
        if rng.random() < {"mix": 0.5, "holes": 0.7, "down": 0.3}[kind]:
            plan = []
            for _ in range(rng.randint(1, rounds + 1)):
                x = rng.random()
                if x < (0.6 if kind == "holes" else 0.25):
                    plan.append(None)
                elif x < 0.85:
                    plan.append(rng.choice([0, 429, 500, 502, 503, 504]))
                else:
                    plan.append(rng.choice([400, 404, 409, 422, 501]))
                    break
            parts[r] = plan
    size = rng.randint(1, 5) if n < 30 else rng.randint(4, 50)
    calls = {}
    for k in range(1, 3 * (count // size + 1) + 1):
        if rng.random() < (0.45 if kind == "down" else 0.1):
            calls[str(k)] = rng.choice([0, 429, 500, 502, 503, 503, 504, 400, 401])
    print(json.dumps({"refs": refs, "size": size, "rounds": rounds, "parts": parts, "calls": calls}, ensure_ascii=False))
