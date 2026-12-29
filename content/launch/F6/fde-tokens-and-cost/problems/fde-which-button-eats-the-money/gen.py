import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["photo", "hint", "check-my-answer", "note-to-parents"]
for _ in range(t):
    calls = []
    for i in range(rng.randint(0 if n < 50 else n // 2, n)):
        c = {"id": i + 1, "cost": rng.choice([0, 5, 5, 10, 25, rng.randint(0, 300)])}
        r = rng.random()
        if calls and r < (0.97 if kind == "deep" else 0.6):
            c["parent"] = calls[-1]["id"] if kind == "deep" or rng.random() < 0.5 else rng.choice(calls)["id"]
            if rng.random() < 0.5:
                c["button"] = rng.choice(["safety-check", "second-try", "hint"])
        elif r < (0.8 if kind == "lost" else 0.65) and kind != "deep":
            c["parent"] = 100000 + rng.randint(1, 3)
            if rng.random() < 0.5:
                c["button"] = "photo"
        else:
            if rng.random() < 0.3:
                c["parent"] = None
            r = rng.random()
            if r < 0.85:
                c["button"] = rng.choice(names)
            elif r < 0.95:
                c["button"] = rng.choice([None, ""])
        calls.append(c)
    if rng.random() < 0.7:
        calls.reverse()
    elif kind != "deep":
        rng.shuffle(calls)
    print(json.dumps({"calls": calls}))
