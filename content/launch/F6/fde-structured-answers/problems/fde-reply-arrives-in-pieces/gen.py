import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
BITS = ["Delhi ", "to ", "Goa", "₹4,500 ", "₹", " 6:40\n", "जयपुर ", "train", "", " ", "🚆", "Zoë", "\"A1\"", "window\\aisle", "{", "3 "]
PARTS = ["outward", "return", "hotel", "नोट"]
print(t)
for _ in range(t):
    lines, ended = [], set()
    for _ in range(rng.randint(0, n)):
        x = rng.random()
        left = [p for p in PARTS if p not in ended]
        if x < 0.12 or not left:
            lines.append(None)
        elif x < 0.24:
            p = rng.choice(left)
            ended.add(p)
            lines.append({"part": p, "end": True})
        else:
            lines.append({"part": rng.choice(left), "text": "".join(rng.choice(BITS) for _ in range(rng.randint(1, 3)))})
    size = len("".join(("" if x is None else json.dumps(x, ensure_ascii=False)) + "\n" for x in lines).encode("utf-8"))
    lost = 0 if rng.random() < 0.5 else rng.choice([1, 1, 2, rng.randint(0, 40)])
    lost = min(lost, size)
    size -= lost
    many = {"big": rng.randint(0, 3), "tiny": min(80, max(1, size // 3))}.get(kind, rng.randint(0, 12))
    cuts = sorted(rng.randint(0, size) for _ in range(many))
    print(json.dumps({"lines": lines, "lost": lost, "cuts": cuts}, ensure_ascii=False).replace("  ", " \\u0020"))
