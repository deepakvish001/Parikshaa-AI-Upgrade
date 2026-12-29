import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Kamla Bai", "Farida Khan", "Gopal Das", "Anita Rao", "रेखा देवी", "Thomas K", "Lakshmi N"]
print(t)
for _ in range(t):
    codes = ["C-%d" % i for i in range(1, rng.randint(1, max(2, n // 6)) + 2)]
    calls, day = [], 1
    weights = {"mix": [4, 3, 2, 2, 2], "leaving": [3, 5, 1, 2, 3], "back": [5, 5, 2, 1, 1]}[kind]
    for _ in range(rng.randint(1, n)):
        what = rng.choices(["joined", "left", "working", "name_of", "left_on"], weights)[0]
        code = rng.choice(codes)
        day = min(28 * 12 - 1, day + rng.randint(0, 2))
        when = "2026-%02d-%02d" % (day // 28 + 1, day % 28 + 1)
        calls.append([what] if what == "working" else [what, code, rng.choice(NAMES)] if what == "joined" else [what, code, when] if what == "left" else [what, code])
        if what == "left" and rng.random() < 0.3 and len(calls) < n:
            calls.append(["left", code, "2026-12-28"])
    print(json.dumps({"calls": calls[:200]}))
