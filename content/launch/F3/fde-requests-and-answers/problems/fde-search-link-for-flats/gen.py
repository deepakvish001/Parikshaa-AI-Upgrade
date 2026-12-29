import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["Bandra & Khar", "Sky/Line Phase 2", "2BHK", "north-east", "50% down", "C++ Tower", "Zoë Heights", "पुणे", "a=b", "what?", "#7", "plain", "~old_name.v2", "Lake View", "tower:B", "%20", "It's", "(new)", "😀"]
NAMES = ["area", "bhk", "facing", "parking", "furnished", "max price", "tag", "q", "sort", "tower[]"]
print(t)
for _ in range(t):
    base = rng.choice(["https://sales.builder.example/api", "https://sales.builder.example/api/", "https://sales.builder.example", "http://10.0.0.5:8080/v2/"])
    easy = kind == "falsy"
    word = lambda: rng.choice(["2BHK", "plain", "north-east"] if easy else WORDS)
    path = [rng.choice(["projects", word(), str(rng.randint(1, 999))]) for _ in range(rng.randint(1, 2 if n < 6 else 6))]
    params = []
    for _ in range(rng.randint(0, n)):
        r = rng.random()
        if easy:
            value = rng.choice([None, 0, False, True, "", [], 0, [0], [""]])
        elif kind == "none":
            value = rng.choice([None, []])
        elif r < 0.45:
            value = word()
        elif r < 0.6:
            value = rng.choice([0, 1, 7500000, -5])
        elif r < 0.7:
            value = rng.random() < 0.5
        elif r < 0.8:
            value = None
        elif r < 0.85:
            value = ""
        else:
            value = [rng.choice([word(), rng.randint(0, 5)]) for _ in range(rng.randint(0, 4))]
        params.append([rng.choice(NAMES), value])
    print(json.dumps({"base": base, "path": path, "params": params}))
