import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
CODES = ["no_name", "no_phone", "age_fit", "class_bad", "photo_missing", "twice", "caste_blank", "bank_ifsc", "height_odd", "\u0928\u093e\u092e_blank", "dob_future", "bus_far"]
print(t)
for _ in range(t):
    levels = {}
    for c in CODES:
        w = {"mix": [4, 5, 2, 2], "new": [1, 3, 2, 7], "agree": [4, 6, 1, 1]}[kind]
        level = rng.choices(["error", "warning", "off", None], w)[0]
        if level:
            levels[c] = level
    rows, number = [], rng.randint(2, 9)
    for _ in range(rng.randint(n // 2, n)):
        number += rng.choice([1, 1, 1, 2, 5])
        found = rng.sample(CODES, rng.choice([0, 0, 1, 1, 2, 3, 5]))
        p = 0.7 if kind == "agree" else 0.25
        agreed = [c for c in CODES if (c in found and rng.random() < p) or rng.random() < 0.05]
        rng.shuffle(agreed)
        rows.append({"row": number, "found": found, "agreed": agreed})
    print(json.dumps({"levels": levels, "rows": rows}))
