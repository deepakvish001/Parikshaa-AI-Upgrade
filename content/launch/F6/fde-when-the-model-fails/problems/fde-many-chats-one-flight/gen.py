import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha", "Bilal", "Chitra", "Dev", "Esther", "Farid", "G\u00fcl", "Hema", "Ishan", "Jaya", "Kabir", "Lata"]
KEYS = ["K712 en", "K712 hi", "K90 en"]
print(t)
for _ in range(t):
    tries, old = rng.randint(1, 3), rng.choice([0, 3, 10, 30])
    names = NAMES[:rng.randint(2, 12 if n > 20 else 5)]
    keys = KEYS[:1 if kind == "one" else rng.randint(1, 3)]
    at, ev, calls = 0, [], 1
    for _ in range(rng.randint(1, n)):
        at += rng.choice([0, 0, 1, 2, old, old + 1]) if rng.random() < 0.8 else rng.randint(0, 40)
        x = rng.random()
        lone = 0.75 if kind == "leaves" else 0.62
        if x < 0.5 or not ev:
            ev.append({"at": at, "who": rng.choice(names), "ask": rng.choice(keys)})
            calls += rng.random() < 0.35
        elif x < lone:
            ev.append({"at": at, "leave": rng.choice(names)})
        else:
            c = max(1, int(calls) - rng.choice([0, 0, 0, 1, 1, 2, 3]))
            if rng.random() < (0.7 if kind == "fails" else 0.4):
                ev.append({"at": at, "fail": c})
                calls += rng.random() < 0.6
            else:
                ev.append({"at": at, "answer": c, "text": "Belt %d" % rng.randint(1, 9)})
    print(json.dumps({"tries": tries, "old": old, "events": ev}))
