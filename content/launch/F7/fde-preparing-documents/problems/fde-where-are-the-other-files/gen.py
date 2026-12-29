import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
MODELS = ["TR-20", "TR-40", "TR-65", "KH-8", "KH-12"]
print(t)
for _ in range(t):
    k = rng.randint(0, n)
    models = MODELS[:2] if kind in ("copies", "edge") else MODELS if n < 50 else ["TR-%d" % x for x in range(20, 20 + max(3, n // 5))]
    files = []
    for i in range(k):
        pages = rng.randint(1, 60)
        letters = pages * rng.randint(50, 2000)
        if rng.random() < (0.35 if kind == "scans" else 0.12):
            letters = rng.choice([0, 50 * pages - 1, pages])
        elif rng.random() < 0.2:
            letters = 50 * pages
        status = "final" if rng.random() < (0.6 if kind == "drafts" else 0.88) else rng.choice(["draft", "review", "Final"])
        rev = rng.randint(1, 2 if kind == "copies" else 4)
        if kind in ("drafts", "scans") and (status != "final" or letters < 50 * pages):
            rev += 2
        files.append({"name": "f%03d.pdf" % (i + 1), "model": rng.choice(models), "lang": rng.choice(["en", "en", "hi", "ta", "de"]), "rev": rev, "status": status, "pages": pages, "letters": letters, "sum": "s%d" % rng.randint(1, 3 if kind == "copies" else 2 * k)})
    rng.shuffle(files)
    print(json.dumps({"files": files, "languages": rng.choice([["en"], ["en", "hi"], ["en", "hi", "ta"], ["hi", "en"], [] if rng.random() < 0.3 else ["en"]])}))
