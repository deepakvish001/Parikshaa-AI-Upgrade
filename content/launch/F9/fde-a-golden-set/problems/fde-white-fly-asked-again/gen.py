import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
base = ["white fly on cotton", "yellow leaves in paddy", "spray 2.5 ml or 5 ml", "spray 25 ml or 5 ml", "when to sow gram", "is 1-2 kg urea fine", "is 12 kg urea fine", "mandi rate of onion", "onion rate of mandi", "stem borer/top borer", "jalapeño seed for a small field", "drip pipe 16mm"]
dists = ["Akola", "Latur", "Beed", "Satara"]
def dress(s):
    out = []
    for w in s.split():
        r = rng.random()
        out.append(w.upper() if r < 0.15 else w.capitalize() if r < 0.4 else w)
    s = (rng.choice([" ", " ", "  ", ", ", " - "]) if rng.random() < 0.5 else " ").join(out)
    return s + rng.choice(["", "?", "??", ".", " ?", "!", " "])
print(t)
for c in range(t):
    m = n if kind == "full" else rng.randint(0, n)
    use = rng.sample(base, rng.randint(2, 5)) if kind != "wide" else base
    ds = dists[:1] if kind == "one" else dists[:rng.randint(1, 4)]
    qs = []
    for i in range(m):
        if kind == "blank" and rng.random() < 0.4:
            text = rng.choice(["", "???", " . ", "-", "?!"])
        elif kind == "dose":
            text = dress(rng.choice(base[2:4] + base[5:7]))
        else:
            text = dress(rng.choice(use))
            if kind == "full" and rng.random() < 0.7:
                text = "plot " + str(rng.randint(1, 400)) + " " + text
        qs.append({"id": "Q" + str(1000 + i), "district": rng.choice(ds), "text": text[:80]})
    print(json.dumps(qs, ensure_ascii=False).replace("  ", " \\u0020"))
