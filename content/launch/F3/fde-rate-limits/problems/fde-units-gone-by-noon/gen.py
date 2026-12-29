import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["Vote", "on", "Sunday", "booth", "has", "moved", "to", "the", "school", "bring", "your", "card", "water", "is", "rising", "leave", "low", "ground", "now", "7am-6pm,", "ward", "14."]
ODD = ["\u20b9", "\u092c\u093e\u0922\u093c", "\u0935\u094b\u091f", "\u2013", "\u00e9", "\u0c13\u0c1f\u0c41"]


def text(size, odd):
    s = ""
    while len(s) < size:
        s += rng.choice(WORDS) + " "
    s = s[:size]
    if odd:
        w = rng.choice(ODD)[:size]
        at = rng.randint(0, size - len(w))
        s = s[:at] + w + s[at + len(w):]
    return s


print(t)
for _ in range(t):
    per_minute = rng.choice([1, 2, 3, 5, 8, 12, 20]) if kind != "wide" else rng.choice([10, 40, 100, 1000])
    jobs = []
    for _ in range(rng.randint(0, n)):
        r = rng.random()
        if r < 0.15:
            jobs.append({"kind": "status"})
        elif r < 0.35:
            jobs.append({"kind": "voice", "seconds": rng.choice([1, 20, 29, 30, 31, 45, 59, 60, 61, 90, 91, rng.randint(1, 600)])})
        else:
            odd = rng.random() < 0.5
            near = [70, 71, 134, 135, 201, 202] if odd else [70, 71, 160, 161, 306, 307, 459, 460]
            size = rng.choice(near) + rng.choice([0, 0, -1]) if kind == "edge" else rng.choice([rng.randint(1, 80), rng.randint(60, 330), rng.choice(near)])
            jobs.append({"kind": "text", "text": text(size, odd)})
    print(json.dumps({"per_minute": per_minute, "jobs": jobs}))
