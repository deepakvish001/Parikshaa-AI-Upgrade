import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SCHOOLS = ["GPS Rampur", "GPS Tola", "KV 2", "St. Anne", "\u0928\u0935\u094b\u0926\u092f", "GMS Lake"]
COLUMNS = ["age", "class", "name", "phone", "village"]
PROBLEMS = ["empty", "not a number", "not in the list", "twice", "too long"]
print(t)
for _ in range(t):
    schools = SCHOOLS[:rng.randint(1, len(SCHOOLS))]
    causes = [(c, p) for c in COLUMNS for p in PROBLEMS]
    rng.shuffle(causes)
    causes = causes[:rng.randint(1, 4 if kind == "ties" else 14)]
    rows = {"mix": 9, "twice": 6, "ties": 4, "many": 400}[kind]
    out = []
    for _ in range(rng.randint(n // 2, n)):
        if out and rng.random() < (0.5 if kind == "twice" else 0.1):
            out.append(dict(rng.choice(out)))
            continue
        i = min(rng.randrange(len(causes)), rng.randrange(len(causes)))
        out.append({"school": rng.choice(schools), "row": rng.randint(2, 1 + rows), "column": causes[i][0], "problem": causes[i][1]})
    print(json.dumps({"findings": out, "top": rng.randint(1, 3) if kind != "many" else rng.randint(1, 10)}))
