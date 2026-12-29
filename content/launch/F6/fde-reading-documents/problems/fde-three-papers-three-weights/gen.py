import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
KINDS = ["invoice", "packing_list", "bill_of_lading", "certificate", "insurance", "mail"]
POOL = {"net_kg": ["4820", "4280", "820", "482"], "cartons": ["40", "140", "41"], "origin": ["Taiwan", "South Korea", "Korea"], "buyer": ["श्री गणेश ट्रेडर्स", "Müller & Söhne", "Müller"], "value": ["12400.00", "12400", "2400.00"], "port": ["Mundra", "Old Mundra"], "container": ["LXU 4471", "LXU 447", "4471"], "currency": ["USD", "US"]}
print(t)
for _ in range(t):
    fields = rng.sample(list(POOL), rng.randint(0 if rng.random() < 0.05 else 1, 8 if n > 8 else 3))
    papers, used = [], set()
    kinds = KINDS if n > 8 else rng.sample(KINDS, rng.randint(1, 4))
    for _ in range(rng.randint(0, n)):
        k, rev = rng.choice(kinds), rng.randint(1, 3 if n <= 8 else 60)
        if (k, rev) in used:
            continue
        used.add((k, rev))
        text, readers = [], [{}, {}]
        for f in fields:
            x = rng.random()
            true = POOL[f][0] if rng.random() < 0.5 else rng.choice(POOL[f])
            if x < (0.35 if kind == "silent" else 0.15):
                if rng.random() < 0.4:
                    readers[rng.randint(0, 1)][f] = rng.choice(POOL[f] + [None])
                continue
            text += [f.replace("_", " "), true]
            other = rng.choice(POOL[f])
            if rng.random() < (0.6 if kind == "torn" else 0.2):
                text += ["gross", other]
            for r in readers:
                y = rng.random()
                r[f] = true if y < 0.6 else other if y < 0.85 else rng.choice(POOL[f]) if y < 0.93 else None
        papers.append({"kind": k, "revision": rev, "text": " ".join(text)[:400].strip(), "readers": readers})
    ranks = {f: rng.sample(KINDS, rng.randint(1, 6)) if rng.random() < 0.3 else rng.sample(kinds, rng.randint(1, len(kinds))) for f in fields}
    print(json.dumps({"papers": papers, "ranks": ranks}, ensure_ascii=False))
