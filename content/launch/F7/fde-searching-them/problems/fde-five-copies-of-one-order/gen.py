import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SCHEMES = ["cycle", "hostel", "books", "meals", "bus"]
WORDS = ["girl", "class", "form", "school", "month", "money", "room", "free", "order", "office", "list", "date", "bank", "proof", "town", "बेटी"]
print(t)
for _ in range(t):
    m = rng.randint(n // 2 if kind == "large" else 0, n)
    schemes = SCHEMES[:rng.randint(1, 5)]
    base = []
    for _ in range(rng.randint(1, 30 if kind == "large" else 5)):
        size = rng.randint(1, 50 if kind == "large" else 7)
        pool = WORDS + ["w%d" % x for x in range(150)] if kind == "large" else WORDS
        base.append((rng.choice(schemes), [rng.choice(pool) for _ in range(size)]))
    hits = []
    for i in rng.sample(range(1, 999), m):
        scheme, ws = rng.choice(base)
        ws = list(ws)
        for _ in range(rng.choice([0, 1, 1, 2, 3]) if kind != "large" else rng.randint(0, 12)):
            roll = rng.random()
            if roll < 0.5:
                ws[rng.randrange(len(ws))] = rng.choice(WORDS)
            elif roll < 0.8 and len(ws) < 60:
                ws.append(rng.choice(WORDS))
            elif len(ws) > 1:
                ws.pop()
        if rng.random() < 0.15:
            scheme = rng.choice(schemes)
        hits.append({"id": "%s/%d" % (rng.choice(["WCD", "EDU"]), i), "scheme": scheme, "text": " ".join(rng.choice([w, w, w + ",", w.capitalize()]) for w in ws)})
    same = rng.choice([50, 60, 75]) if kind != "edge" else rng.choice([1, 20, 25, 33, 50, 67, 100])
    k = rng.randint(1, 20) if kind == "large" else rng.randint(1, 7)
    print(json.dumps({"hits": hits, "k": k, "per": rng.choice([1, 1, 2, 3]), "same": same}, ensure_ascii=False))
