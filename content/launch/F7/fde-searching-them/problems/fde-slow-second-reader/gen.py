import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FILL = ["the", "form", "is", "at", "office", "for", "every", "house", "old", "list", "bring", "copy", "गाँव"]
MATTER = ["widow", "pension", "amount", "month", "death", "certificate"]
print(t)
for _ in range(t):
    limit = rng.randint(5, 50) if kind == "large" else rng.randint(1, 5)
    size = rng.randint(1, 16) if kind == "large" else rng.randint(1, 4)
    hits = []
    for i in rng.sample(range(1, 999), rng.randint(n // 2 if kind == "large" else 0, n)):
        m = rng.randint(1, 200 if kind == "large" else 9)
        share = rng.choice([0, 0.1, 0.4])
        hits.append({"id": "PEN/%d" % i, "text": " ".join(rng.choice(MATTER) if rng.random() < share else rng.choice(FILL) for _ in range(m))})
    pieces = sum(-(-len(h["text"].split()) // limit) for h in hits)
    want = -(-pieces // size)
    if kind == "short":
        calls = rng.randint(0, max(1, want))
    else:
        calls = min(100, want + rng.randint(-1, 3))
    calls = max(0, min(100, calls))
    busy = [c for c in range(1, calls + 1) if rng.random() < (0.35 if kind == "busy" else 0.12)]
    worth = {w: rng.randint(1, 4) for w in MATTER if rng.random() < 0.8}
    print(json.dumps({"hits": hits, "k": rng.randint(1, 50 if kind == "large" else 7), "limit": limit, "size": size, "calls": calls, "busy": busy, "worth": worth}, ensure_ascii=False))
