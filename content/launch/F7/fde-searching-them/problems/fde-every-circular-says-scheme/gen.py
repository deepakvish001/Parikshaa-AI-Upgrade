import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
COMMON = ["the", "scheme", "office", "apply", "form", "district", "of", "for", "to", "in"]
RARE = ["pension", "pensioner", "cycle", "motorcycle", "pan", "panchayat", "pond", "widow", "ration", "card", "cards", "girl", "loan", "seed", "well", "toilet", "hostel", "मज़दूर", "naïve"]
print(t)
for _ in range(t):
    m = rng.randint(0 if kind == "mix" else 2, n)
    rare = rng.sample(RARE, rng.randint(2, 6)) if kind != "large" else RARE
    cs = []
    for i in rng.sample(range(1, 999), m):
        size = rng.randint(1, 60 if kind == "large" else 9)
        body = [rng.choice(rare if rng.random() < 0.4 else COMMON) for _ in range(size)]
        if kind == "repeat" and rng.random() < 0.5:
            body += [rng.choice(["scheme", rng.choice(rare)])] * rng.randint(3, 9)
        body = body[:60]
        body = [rng.choice([w, w, w, w.capitalize(), w + ",", w + ".", "(" + w + ")", w.upper()]) for w in body]
        head = [rng.choice(rare + ["Scheme", "List"]) for _ in range(rng.randint(1, 3))]
        cs.append({"id": rng.choice(["PEN", "CYC", "GEN"]) + "-%03d" % i, "subject": " ".join(head), "text": " ".join(body)})
    q = [rng.choice(rare + ["scheme", "the", "for", "passport"]) for _ in range(rng.randint(1, 5))]
    if rng.random() < 0.3:
        q.append(q[0])
    print(json.dumps({"circulars": cs, "question": " ".join(q) + rng.choice(["", "?"]), "k": rng.randint(1, 20 if kind == "large" else 5)}, ensure_ascii=False))
