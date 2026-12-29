import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GROUPS = [["below poverty line", "bpl", "yellow card", "poor family"], ["instalment", "kist", "part payment"], ["ration card", "food card", "rc"],
          ["ration", "monthly grain"], ["disability", "pwd", "handicap certificate"], ["block office", "bdo", "block"], ["old age pension", "vridha pension", "oap"],
          ["pension", "monthly money"], ["bank account", "khata", "passbook"], ["aadhaar", "uid", "uid card"], ["card", "patra"], ["line", "queue"]]
SINGLE = ["last", "date", "form", "list", "widow", "late", "money", "pensioner", "cardboard", "families", "गाँव"]
SKIP = ["the", "for", "of", "a", "my", "is"]
print(t)
for _ in range(t):
    groups = [list(g) for g in rng.sample(GROUPS, rng.randint(0 if kind == "mix" else 4, 12 if kind != "mix" else 7))]
    for g in groups:
        rng.shuffle(g)
    phrases = [p for g in groups for p in g]
    pieces = [w for g in GROUPS for p in g for w in p.split()]

    def text(most, share):
        out = []
        while len(out) < most:
            roll = rng.random()
            if phrases and roll < share:
                out += rng.choice(phrases).split()
            elif roll < share + 0.15:
                out.append(rng.choice(pieces))
            else:
                out.append(rng.choice(SINGLE + SKIP))
        return [rng.choice([w, w, w, w.upper(), w.capitalize(), w + ","]) for w in out[:most]]

    days = rng.sample(["2024-01-05", "2025-06-30", "2025-07-01", "2026-04-01", "2026-04-02"], rng.randint(1, 4))
    cs = []
    for i in rng.sample(range(1, 999), rng.randint(n // 2 if kind == "large" else 0, n)):
        size = rng.randint(20, 60) if kind == "large" else rng.randint(0, 12)
        cs.append({"id": rng.choice(["PEN", "RAT"]) + "-%03d" % i, "date": rng.choice(days), "text": " ".join(text(size, 0.45))})
    q = text(rng.randint(1, 8), 0.6)
    skip = [w for w in SKIP if rng.random() < 0.85]
    print(json.dumps({"circulars": cs, "groups": groups, "skip": skip, "question": " ".join(q) + rng.choice(["", "?"]), "k": rng.randint(1, 20 if kind == "large" else 5)}, ensure_ascii=False))
