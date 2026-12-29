import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = "turn the shaft by hand and look for oil on the seat then close valve pump ring 80 °C slowly until it is dry".split()
HEADS = ["TR-20", "TR-40", "Seal", "Removing the seal", "Oil", "Test run", "Winter", "Spare parts", "Paint", "तेल"]
print(t)
for _ in range(t):
    size = rng.randint(1, 12) if n < 40 else rng.choice([20, 60, 150, 400])
    lines, level = [], 0
    for i in range(rng.randint(0, n)):
        if lines and rng.random() < (0.75 if kind == "long" else 0.55):
            top = size * 2 + 2 if kind == "long" else size + 1 if kind == "tight" else max(2, size // 2)
            k = rng.randint(1, min(100, top))
            if kind == "tight" and rng.random() < 0.4:
                k = min(100, rng.choice([size, max(1, size // 2), size + 1]))
            lines.append([0, " ".join(rng.choice(WORDS) for _ in range(k))])
            continue
        if kind == "jump":
            level = rng.choice([1, 3, 2, 5, 3])
        elif kind == "climb":
            level = level - 1 if level > 1 else rng.randint(2, 6)
        else:
            level = rng.randint(1, min(6, level + 1))
        lines.append([level, rng.choice(HEADS)])
    print(json.dumps({"lines": lines, "size": size}, ensure_ascii=False))
