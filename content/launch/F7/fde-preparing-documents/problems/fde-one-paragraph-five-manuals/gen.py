import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
BASE = ["drain the pump and store it in a dry room away from frost", "tighten the four screws of the cover to 12 Nm crosswise and wait an hour", "close the valve before you open the cover of the MODEL and let it cool", "the MODEL takes 1.4 litres of oil", "use gloves", "do not run the MODEL dry", "stop", "fill oil to the red line and turn the shaft by hand until it runs free"]
OTHER = ["room", "shed", "valve", "slowly", "always", "then", "तेल", "first", "MODEL"]
NUMBERS = ["12", "21", "1.4", "80", "M10"]
MODELS = ["TR-20", "TR-40", "TR-65", "Jalna"]


def change(words):
    words = list(words)
    x, k = rng.random(), rng.randrange(len(words))
    if x < 0.35:
        words[k] = rng.choice(OTHER)
    elif x < 0.55:
        words.insert(rng.choice([k, len(words)]), rng.choice(OTHER))
    elif x < 0.7 and len(words) > 1:
        words.pop(rng.choice([k, -1]))
    elif x < 0.8:
        j = rng.randrange(len(words))
        words = words[j:] + words[:j]
    elif x < 0.95:
        spots = [i for i, w in enumerate(words) if any(c.isdigit() for c in w)]
        if spots:
            words[rng.choice(spots)] = rng.choice(NUMBERS)
        elif kind == "numbers":
            words.insert(k, rng.choice(NUMBERS))
    return words


print(t)
for _ in range(t):
    base = [b.split() for b in rng.sample(BASE, 2 if kind in ("chain", "numbers") else 4)]
    if n > 40:
        base = [b + rng.choice(BASE).split() + rng.choice(BASE).split() for b in base]
    parts = []
    for i in range(rng.randint(0, n)):
        b = rng.randrange(len(base))
        words = base[b]
        for _ in range(rng.choice([0, 1, 1, 2])):
            words = change(words)
        if kind == "chain":
            base[b] = words
        words = words[:55] or ["stop"]
        model = rng.choice(MODELS)
        shown = [model if w == "MODEL" else w for w in words]
        if rng.random() < 0.15:
            shown = [rng.choice(MODELS) if w == "MODEL" else w for w in words]
        k = rng.randrange(len(shown))
        shown[k] = rng.choice(["%s", "%s,", "(%s)", "%s:"]) % shown[k]
        shown[0] = shown[0][:1].upper() + shown[0][1:]
        parts.append({"id": "p%d" % (i + 1), "model": model, "text": " ".join(shown) + rng.choice([".", "", " ."])})
    print(json.dumps({"parts": parts, "share": rng.choice([30, 40, 50, 60, 70, 80, 100])}))
