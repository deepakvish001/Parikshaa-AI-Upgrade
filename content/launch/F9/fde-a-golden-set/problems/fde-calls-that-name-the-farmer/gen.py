import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
names = ["Ram Kishan", "Mina Devi", "Hari", "Sita Ram Patil", "Rice Joseph", "José Lobo", "Kapil Dhan", None]
places = ["Pipli", "Dhan", "Ner", "Patil", "Kheda", None]
inside = ["gram", "Gram", "program", "minat", "harit", "generic", "dinner", "Khedabai", "dhaniya", "dhan", "Dhan", "rice", "Rice"]
plain = ["my", "field", "of", "cotton", "has", "yellow", "leaves", "near", "the", "well", "spray", "10", "kg", "and", "1800", "rupees", "Is", "it", "right"]
def number():
    d = "".join(rng.choice("0123456789") for _ in range(rng.choice([9, 10, 10, 11, 12])))
    r = rng.random()
    if r < 0.3:
        d = d[:5] + "-" + d[5:]
    elif r < 0.5:
        d = "+91-" + d
    elif r < 0.6:
        d = d[:4] + "x" + d[4:]
    return d
print(t)
for _ in range(t):
    name, village = rng.choice(names), rng.choice(places)
    if kind == "null":
        name = None if rng.random() < 0.7 else name
        village = None if rng.random() < 0.7 else village
    ws = []
    for _ in range(n if kind == "full" else rng.randint(1, n)):
        r = rng.random()
        if r < 0.2 and name:
            w = rng.choice(name.split())
            w = rng.choice([w, w, w.lower(), w.upper()])
        elif r < 0.3 and village:
            w = rng.choice([village, village.lower()])
        elif r < (0.7 if kind == "digits" else 0.4):
            w = number()
        elif r < (0.9 if kind == "inside" else 0.6):
            w = rng.choice(inside)
        else:
            w = rng.choice(plain)
        r = rng.random()
        w += "" if r < 0.7 else rng.choice([",", ".", "?", "!!", "?,"])
        if rng.random() < 0.05:
            w = "." + w
        if rng.random() < 0.03:
            w = rng.choice(["?", "...", "-", "+"])
        ws.append(w[:30])
    print(json.dumps({"name": name, "village": village, "text": " ".join(ws)}, ensure_ascii=False))
