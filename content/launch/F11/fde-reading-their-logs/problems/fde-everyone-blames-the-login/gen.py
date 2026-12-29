import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["gateway", "login", "vault", "risk", "disk", "link", "prices", "mail"]
print(t)
for _ in range(t):
    k = rng.randint(2, 8)
    names = NAMES[:k]
    calls = {}
    for i, a in enumerate(names):
        if rng.random() < 0.85:
            down = names[i + 1:] if kind != "circle" else [b for b in names if b != a]
            if kind == "chain":
                down = names[i + 1:i + 2]
            calls[a] = rng.sample(down, min(len(down), rng.randint(0, 2) if kind != "chain" else 1))
    reach = rng.choice([0, 1, 5, 10, 30])
    texts = ["refused", "no answer", "slow answer", "cannot read file", "\u0924\u093e\u0932\u093e \u092c\u0902\u0926"]
    at = 33000
    lines = []
    size = rng.randint(0, n) if n < 300 else n
    if kind == "chain":
        order = names[::-1]
        for s in order:
            for _ in range(rng.randint(1, 2)):
                lines.append((at, s, rng.choice(texts)))
            at += rng.choice([reach, reach, max(0, reach - 1), reach + 1]) if rng.random() < 0.6 else rng.randint(0, reach)
        while len(lines) < size:
            lines.append((at, "gateway", "refused"))
            at += rng.randint(0, 2)
    else:
        while len(lines) < size:
            lines.append((at, rng.choice(names), rng.choice(texts[: rng.randint(1, 5)])))
            at += rng.choice([0, 0, 1, reach, reach + 1]) if rng.random() < 0.7 else rng.randint(0, 5)
    if rng.random() < 0.3:
        lines.insert(0, (32000, rng.choice(NAMES), "slow answer"))
    # the lines of one second stand in any order
    lines = sorted(lines, key=lambda x: (x[0], rng.random()))
    usual = [[s, x] for s in names for x in texts if rng.random() < (0.6 if kind == "noise" else 0.1)]
    print(json.dumps({"calls": calls, "usual": usual, "lines": [{"at": "%02d:%02d:%02d" % (a // 3600, a // 60 % 60, a % 60), "service": s, "text": x} for a, s, x in lines], "reach": reach}))
