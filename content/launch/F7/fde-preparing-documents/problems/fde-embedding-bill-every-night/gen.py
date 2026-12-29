import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TEXTS = ["Fill to the red line.", "Switch off first.", "Dry the seat.", "Tighten to 12 Nm.", "Tighten to 21 Nm.", "Heat to 80 °C.", "तेल भरो", "Turn it by hand.", "Look for leaks.", "Use gloves.", "Do not run it dry.", "Two men lift it."]
MANUALS = ["TR-20", "TR-40", "TR-65", "KH-8"]


def words():
    text = rng.choice(TEXTS[:3] if kind == "twice" else TEXTS)
    return text if n < 40 or rng.random() < 0.3 else text + " Step %d." % rng.randint(1, 200)


print(t)
for _ in range(t):
    batch = rng.randint(1, 5) if n < 40 else rng.randint(5, 50)
    old, tonight = [], {}
    for m in MANUALS:
        parts = [{"id": "%s#%d" % (m, k + 1), "manual": m, "page": 1 + k // 2, "text": words()} for k in range(rng.randint(0, n // 4))]
        if kind != "first" or rng.random() < 0.2:
            old += parts
        x = rng.random()
        if x < (0.4 if kind == "closed" else 0.12):
            tonight[m] = None
            continue
        if x > (0.75 if kind == "closed" else 0.9):
            continue
        shift, new = rng.choice([0, 0, 1, 2]), []
        for p in parts:
            y = rng.random()
            if y < 0.1:
                continue
            q = {"id": p["id"], "page": p["page"] + (shift if kind != "same" else 0), "text": p["text"]}
            if y < (0.7 if kind == "twice" else 0.3) and kind != "same":
                q["text"] = words()
            new.append(q)
        for k in range(rng.randint(0, 2)):
            new.append({"id": "%s#%d" % (m, 100 + k), "page": 9, "text": words()})
        rng.shuffle(new)
        tonight[m] = new
    print(json.dumps({"batch": batch, "index": old, "tonight": tonight}))
