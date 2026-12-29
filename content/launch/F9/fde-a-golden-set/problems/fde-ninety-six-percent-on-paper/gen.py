import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
pool = "white fly on cotton leaves after rain what to spray in paddy field yellow spots seed rate per acre onion price today safed makkhi kapas par kya karein".split()
def text(k):
    return " ".join(rng.choice(pool) for _ in range(k))
def near(s):
    w = s.split()
    for _ in range(rng.randint(0, 3)):
        r = rng.random()
        if r < 0.4 and len(w) > 1:
            w.pop(rng.randrange(len(w)))
        elif r < 0.8 and len(w) < 20:
            w.insert(rng.randint(0, len(w)), rng.choice(pool))
        else:
            rng.shuffle(w)
    w = [x.upper() if rng.random() < 0.1 else x for x in w]
    return rng.choice([" ", " ", ", ", "-", "/"]).join(w) + rng.choice(["", "?", " !"])
print(t)
for c in range(t):
    full = kind == "full"
    calls = ["C" + str(i + 1) for i in range(500 if full else rng.randint(2, 12))]
    rng.shuffle(calls)
    back = {}
    for i in range(1, len(calls)):
        if rng.random() < (0.9 if kind == "chain" else 0.3 if not full else 0.6):
            back[calls[i]] = calls[i - 1] if kind == "chain" or rng.random() < 0.7 else calls[rng.randrange(i)]
    def call():
        return None if rng.random() < (0.7 if kind == "made" else 0.25) else rng.choice(calls)
    ex = [{"id": "E" + str(i + 1), "call": call(), "text": text(rng.randint(1, 12))} for i in range(20 if full else rng.randint(0, 4))]
    gold = []
    for i in range(n if full else rng.randint(0, n)):
        r = rng.random()
        if ex and r < (0.7 if kind in ("near", "short") else 0.3):
            s = rng.choice(ex)["text"]
            if kind == "short":
                w = s.split()
                s = " ".join(w[:rng.randint(1, len(w))])
            else:
                s = near(s)
        else:
            s = text(rng.randint(1, 10))
        gold.append({"id": "G" + str(i + 1), "call": call(), "text": s, "passed": rng.random() < 0.8})
    rng.shuffle(gold)
    print(json.dumps({"examples": ex, "golden": gold, "callbacks": back, "limit": rng.choice([50, 60, 75, 80, 100])}))
