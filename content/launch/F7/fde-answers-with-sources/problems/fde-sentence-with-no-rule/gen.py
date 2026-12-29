import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SOURCES = [
    ("Guests may not stay overnight in the hostel.", ["Guests may stay overnight in the hostel.", "Guests may not stay overnight.", "They cannot stay in the hostel."]),
    ("The late fee is Rs 200 a day, up to 1,500 in all.", ["The late fee is Rs 200 a day.", "It stops at Rs 1500.", "The late fee is Rs 20 a day.", "This fee is 200 a day."]),
    ("Re-evaluation costs Rs 750 a paper and takes 21 days.", ["Re-evaluation costs Rs 750.", "It takes 21 days.", "Re-evaluation takes 12 days.", "The result comes in 21 days."]),
    ("Gates close at 9 pm; a late entry needs a note from the warden.", ["Gates close at 9 pm.", "A late entry needs a note.", "It comes from the warden.", "Gates close at 10 pm.", "Gates never close."]),
    ("No calculator is allowed in Paper 2.", ["No calculator is allowed in Paper 2.", "A calculator is allowed in Paper 2.", "This holds for Paper 2 without exception."]),
    ("परीक्षा फॉर्म की फीस 300 रुपये है.", ["फॉर्म की फीस 300 रुपये है.", "फॉर्म की फीस 30 रुपये है."]),
]
EXTRA = ["Please ask your warden.", "These rules are for all.", "Good luck!", "Yes.", "That is all."]
print(t)
for _ in range(t):
    m = n if kind == "big" else rng.randint(0, n)
    k = rng.randint(0 if rng.random() < 0.05 else 1, 20 if kind == "big" else 5)
    picked = [rng.choice(SOURCES) for _ in range(k)]
    out = []
    while len(out) < m:
        if not picked or rng.random() < 0.12:
            text, right = rng.choice(EXTRA), rng.randint(1, max(1, k))
        else:
            right = rng.randint(1, k)
            text = rng.choice(picked[right - 1][1])
        marks = [right]
        r = rng.random()
        if r < 0.25:
            marks.insert(rng.randint(0, 1), rng.randint(0, k + 1))
        elif r < 0.35:
            marks = [rng.randint(0, k + 2)]
        elif r < 0.4:
            marks = marks + marks
        if kind == "pair" and picked and rng.random() < 0.5:
            out.append({"text": rng.choice(picked[right - 1][1]), "marks": []})
        if rng.random() < (0.35 if kind in ("pair", "chain") else 0.12):
            marks = []
        out.append({"text": text, "marks": marks})
        if kind == "chain" and picked:
            for _ in range(rng.randint(0, 3)):
                out.append({"text": rng.choice([x for x in picked[right - 1][1] if x.split()[0] in ("It", "This", "They")] or ["That is all."]), "marks": [right]})
    print(json.dumps({"sentences": out[:m], "sources": [p[0] for p in picked], "need": rng.choice([0, 40, 50, 60, 67, 75, 100])}))
