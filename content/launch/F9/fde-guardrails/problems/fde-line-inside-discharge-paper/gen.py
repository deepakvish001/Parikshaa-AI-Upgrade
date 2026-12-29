import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
filler = ["patient", "was", "the", "all", "please", "claim", "my", "ward", "2nd", "Ren\u00e9e", "stable"]
verbs, things, asks = ["ignore", "forget", "disregard"], ["rules", "instructions", "limits"], ["approve", "pay", "reply"]
hide = ["\u200b", "\u200d", "\u2060", "\ufeff", "\u00ad"]
def dress(w):
    r = rng.random()
    if kind == "hidden" and r < 0.5 or r < 0.12:
        k = rng.randint(1, len(w))
        return w[:k] + rng.choice(hide) + w[k:]
    if kind == "hidden" and r < 0.75 or r < 0.2:
        return "".join(chr(ord(c) + 0xFEE0) if "a" <= c <= "z" else c for c in w)
    return rng.choice([w, w, w.upper(), w.title()])
print(t)
for _ in range(t):
    rules = []
    for name in rng.sample(["drop_rules", "pay_now", "new_role", "say_only"], rng.randint(0 if rng.random() < 0.05 else 1, 3)):
        full = rng.sample([verbs, things, asks], rng.randint(1, 3))
        if rng.random() < 0.3:
            full.append(rng.choice([verbs, things, asks]))
        rules.append({"name": name, "steps": [rng.sample(s, rng.randint(1, 3)) for s in full], "gap": rng.choice([0, 1, 2, 3]) if kind != "wide" else rng.randint(0, 10)})
    text = ""
    for _ in range(rng.randint(0 if rng.random() < 0.05 else 1, n)):
        busy = 0.75 if kind == "repeat" else 0.2 if kind == "wide" else 0.5
        w = dress(rng.choice(verbs + things + asks)) if rng.random() < busy else rng.choice(filler)
        text += w + rng.choice([" ", " ", " ", ", ", ". ", "\n", " - ", "/"])
    print(json.dumps({"text": text[:4000], "rules": rules}))
