import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GOODS = ["Lamp, brass", "Lamp, brass", "Hose, blue", "तांबे की कड़ाही", "Wire", "pieces of glass"]
MORE = ["  two metres", "  without plug", "  für Söhne", "  half inch"]
OTHER = ["-- page 7 --", "", "continued on the next page", "Luma Lighting Co.", " ", "*"]
print(t)
for _ in range(t):
    want = rng.randint(1, n)
    lines = [rng.choice(OTHER) for _ in range(rng.choice([0, 0, 1, 2, 7]))]
    while len(lines) < want:
        lines.append("* " + rng.choice(GOODS))
        for _ in range(rng.choice([0, 0, 1, 2]) if kind != "long" or rng.random() < 0.7 else rng.randint(5, 14)):
            lines.append(rng.choice(MORE))
            if rng.random() < 0.15:
                lines.append(rng.choice(OTHER))
        if rng.random() < 0.8:
            lines.append("  pieces %d" % rng.choice([1, 40, 40, 200]))
        if rng.random() < (0.35 if kind == "gaps" else 0.1):
            lines += [rng.choice(OTHER) for _ in range(rng.randint(1, 12 if kind == "gaps" else 2))]
    if rng.random() < 0.05:
        lines = [rng.choice(OTHER) for _ in range(want)]
    lines = lines[:n]
    size = rng.randint(1, 8) if n <= 100 else rng.choice([rng.randint(3, 12), rng.randint(40, 500)])
    print(json.dumps({"size": size, "lines": lines}, ensure_ascii=False, separators=(",", ":")))
