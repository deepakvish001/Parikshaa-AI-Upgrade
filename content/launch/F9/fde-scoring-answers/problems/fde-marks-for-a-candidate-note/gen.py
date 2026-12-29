import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
IDS = ["facts", "short", "notice", "salary", "skills", "tone", "gaps", "place", "résumé date", "language"]
FAULTS = ["age", "married", "caste", "photo", "guess", "phone number"]
print(t)
for _ in range(t):
    lines = [{"id": i, "weight": rng.randint(1, 20 if kind == "full" else 5), "out_of": rng.choice([1, 2, 3, 4, 5, 7, 10] if kind != "third" else [3, 6, 7, 9]), "must": rng.random() < (0.6 if kind == "must" else 0.3)} for i in rng.sample(IDS, rng.randint(6, 10) if kind == "full" else rng.randint(1, 5))]
    faults = {f: rng.choice([5, 10, 15, 20, 40, 100, rng.randint(1, 100)]) for f in rng.sample(FAULTS, rng.randint(0, 6 if kind != "third" else 2))}
    notes = []
    for _ in range(n if kind == "full" else rng.randint(1, n)):
        marks = {}
        for x in lines:
            r = rng.random()
            if r < (0.3 if kind == "must" and x["must"] else 0.08):
                marks[x["id"]] = 0
            elif r < 0.45 and kind != "third":
                marks[x["id"]] = x["out_of"]
            elif r < 0.6:
                marks[x["id"]] = "na"
            elif r < 0.63:
                marks[x["id"]] = None
            elif r < 0.66:
                pass
            else:
                marks[x["id"]] = rng.randint(0, x["out_of"])
        if rng.random() < 0.05:
            marks = {x["id"]: "na" for x in lines}
        seen = [f for f in faults if rng.random() < 0.3]
        if seen and rng.random() < 0.4:
            seen.append(rng.choice(seen))
        notes.append({"marks": marks, "faults": seen})
    print(json.dumps({"rubric": {"lines": lines, "faults": faults, "cap": rng.choice([0, 30, 40, 50, 60, 100])}, "notes": notes}))
