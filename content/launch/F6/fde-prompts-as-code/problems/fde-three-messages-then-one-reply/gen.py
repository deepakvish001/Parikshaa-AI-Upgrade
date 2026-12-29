import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GUEST = ["Hello", "Is 12 May free?", "300 people", "and parking?", "Haan ji", "OK", "क्या लिफ्ट है?", "Wait", "My sister also asked", "Thanks"]
HELPER = ["Welcome to Lotus Lawn.", "12 May is free.", "We have 40 places for cars.", "How many guests?"]
STAFF = ["I give you 5 percent off.", "Come at 11 tomorrow.", "Meena here, all fine."]
NOTE = ["old client", "do not go under 45000", "call back"]
print(t)
for _ in range(t):
    log, at = [], rng.randint(0, 50)
    for _ in range(rng.randint(0, n)):
        w = {"notes": [4, 1, 1, 4], "office": [3, 3, 3, 1]}.get(kind, [5, 3, 1, 1])
        who = rng.choices(["guest", "helper", "staff", "note"], w)[0]
        text = rng.choice({"guest": GUEST, "helper": HELPER, "staff": STAFF, "note": NOTE}[who])
        if rng.random() < 0.08:
            text = rng.choice(["", " ", "\n"])
        log.append({"at": at, "who": who, "text": text})
        at += rng.choice([0, 0, 1]) if kind == "same" else rng.choice([0, 1, 2, 5, 60])
    if rng.random() < 0.6:
        log.append({"at": at, "who": "guest", "text": rng.choice(GUEST)})
    if kind in ("late", "same") and len(log) > 1:
        for _ in range(rng.randint(1, len(log))):
            i = rng.randrange(len(log) - 1)
            log[i], log[i + 1] = log[i + 1], log[i]
    print(json.dumps(log, ensure_ascii=False))
