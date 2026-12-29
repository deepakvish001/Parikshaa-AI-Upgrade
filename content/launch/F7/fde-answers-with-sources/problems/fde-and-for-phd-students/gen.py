import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = {"rule": ["re-evaluation", "guest stay", "late entry", "hall ticket", "mess leave", "medical leave"],
         "group": ["phd", "first year", "final year", "day scholars", "girls hostel"],
         "ask": ["fee", "last date", "form", "fine", "office"]}
OPEN = {"rule": ["What about {}?", "I want to know about {}.", "{} please"], "group": ["And for {}?", "I am in {}.", "Same for {}?"], "ask": ["What is the {}?", "{}?", "And the {}?"]}
SMALL = ["Thank you.", "Ok", "And then?", "Please tell me quickly.", "मतलब?"]


def say(words):
    bits = []
    for kind_, w in words:
        bits.append(rng.choice(OPEN[kind_]).format(w.title() if rng.random() < 0.3 else w))
    return " ".join(bits) if bits else rng.choice(SMALL)


print(t)
for _ in range(t):
    names = {k: rng.sample(v, rng.randint(2, len(v))) for k, v in NAMES.items()}
    gap = rng.choice([0, 5, 30, 60])
    talk, at = [], rng.randint(0, 500)
    m = n if kind == "big" else rng.randint(1, n)
    for i in range(m):
        me = i == m - 1 or rng.random() < 0.6
        at += rng.choice([0, 1, 2, gap, gap, gap + 1] if kind == "gap" else [0, 0, 1, 2, 3, gap] + ([gap + 1] if rng.random() < 0.15 else []))
        words = []
        p = {"rule": 0.65, "group": 0.3, "ask": 0.45}
        if kind == "bare" or i == m - 1:
            p = {"rule": 0.25, "group": 0.3, "ask": 0.4}
        for k in rng.sample(["rule", "group", "ask"], 3):
            if rng.random() < p[k]:
                many = 2 if rng.random() < (0.55 if kind == "two" else 0.2) else 1
                words += [(k, w) for w in rng.sample(names[k], many)]
        if not me:
            words = [("rule", w) for w in rng.sample(names["rule"], rng.randint(0, 2))] + words
        rng.shuffle(words)
        talk.append({"who": "student" if me else "helper", "at": at, "text": say(words)})
    print(json.dumps({"talk": talk, "gap": gap, "names": names}))
