import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
pool = ["emergency", "medicine", "money", "orders", "details", "promise", "rude", "language"]
print(t)
for _ in range(t):
    texts = {}
    for name in ["other", "busy"] + rng.sample(pool, rng.randint(0, len(pool))):
        say = {"en": name + rng.choice([": please call us, chat {ref}.", " text. Quote {ref} or {ref}.", ": our desk is open {24x7}.", " text"])}
        for l in ("hi", "mr", "ta"):
            r = rng.random()
            if r < 0.4:
                say[l] = name + " " + l + rng.choice([" {ref}", "", " \u20b9 {0}"])
            elif r < 0.65:
                say[l] = ""
        texts[name] = {"rank": rng.randint(1, 3 if kind == "ties" else 99), "say": say}
    names = pool + ["brand_new_check"] * 2
    weight = {"stops": (1, 4, 1), "errors": (4, 0, 2), "ties": (1, 5, 1)}.get(kind, (4, 2, 1))
    results = []
    for _ in range(rng.randint(0 if rng.random() < 0.2 else 1, n)):
        v = rng.choices(["pass", "stop", "error"], weight)[0]
        results.append({"check": rng.choice(names), "verdict": v, "note": "score 0.%02d" % rng.randint(10, 99)})
    print(json.dumps({"results": results, "texts": texts, "lang": rng.choice(["en", "hi", "hi", "mr", "ta", "bn"]), "ref": "C-%d" % rng.randint(1, 9999)}))
