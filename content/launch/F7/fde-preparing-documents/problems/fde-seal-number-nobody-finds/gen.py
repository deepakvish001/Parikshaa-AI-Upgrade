import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GROUPS = ["0OQ", "1Il", "5S", "8B", "2Z"]
PLAIN = ["Oil", "the", "ring", "Seal", "BOLT", "SO", "of", "Zone", "l0", "Size", "20", "IS", "Ω", "तेल", "(see", "drawing)", "80", "°C"]
same = {s: [x for x in g if x != s] for g in GROUPS for s in g}
print(t)
for _ in range(t):
    codes = set()
    signs = "0O158BSZ" if kind in ("twins", "right") else "0123456789ABSTOZK"
    for _ in range(rng.randint(0, 200 if n > 30 else 12)):
        code = rng.choice(["TR", "SL", "BO", "ZK"]) + "-" + "".join(rng.choice(signs) for _ in range(rng.randint(1, 3 if kind == "twins" else 5)))
        codes.add(code)
        if kind in ("twins", "right") and rng.random() < 0.6:
            codes.add(code[:3] + "".join(rng.choice([x for x in same.get(c, []) if x != "l"] or [c]) for c in code[3:]))
    codes = sorted(codes)[:200]
    rng.shuffle(codes)
    words = []
    for _ in range(rng.randint(0, n)):
        x = rng.random()
        if x < 0.35 or not codes:
            words.append(rng.choice(PLAIN))
            continue
        word = rng.choice(codes)
        if x > (0.8 if kind == "right" else 0.4):
            word = "".join(rng.choice(same[c]) if c in same and rng.random() < 0.5 else c for c in word)
        if rng.random() < 0.06:
            word = word[:-1] + "7"
        if rng.random() < (0.9 if kind == "marks" else 0.3):
            word = rng.choice(["(%s)", "%s,", "%s.", "(%s", "%s;", "%s),", "%s:"]) % word
        words.append(word)
    print(json.dumps({"text": " ".join(words), "codes": codes}))
