import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["guest_name", "date", "hall", "event", "guests", "advance", "contact_person", "menu"]
GOOD = {"guest_name": ["Meenakshi Iyer", "Zoë D'Souza", "Harpreet Gill", "अंजलि राव"], "date": ["12 February", "3 May 2027"],
        "hall": ["Rangoli Hall", "Lotus Lawn"], "event": ["sangeet", "reception", "thread ceremony"], "guests": [0, 40, 300, 1200],
        "advance": [0, 0, 5000, 25000], "contact_person": ["Mr. Bose", "Farida"], "menu": ["veg", "veg {with jain food}"]}
PLAIN = ["Write a short letter to ", " about the ", " on ", ".\n", " Be polite. ", ", ", "Total: ", " { ", "}", "{}", "{Date}", "{ date }", "{{", "{room 2}"]
print(t)
for _ in range(t):
    part = []
    for _ in range(rng.randint(0, n)):
        part.append(rng.choice(PLAIN[:7]) if kind != "braces" or rng.random() < 0.4 else rng.choice(PLAIN[7:]))
        if rng.random() < 0.8:
            part.append("{" + rng.choice(NAMES) + "}")
    values = {}
    for name in NAMES:
        r = rng.random()
        lost = {"missing": 0.25, "braces": 0.03}.get(kind, 0.08)
        if r < lost / 3:
            continue
        if r < lost:
            values[name] = rng.choice([None, "", " "])
        elif kind == "nested" and rng.random() < 0.5:
            values[name] = rng.choice(["{" + rng.choice(NAMES) + "}", "Team {hall}", "{" + name + "}"])
        else:
            values[name] = rng.choice(GOOD[name])
    order = list(values)
    rng.shuffle(order)
    text = "".join(part)[:2000]
    while "\u0020\u0020" in text:
        text = text.replace("\u0020\u0020", " ")
    print(json.dumps({"template": text, "values": {k: values[k] for k in order}}, ensure_ascii=False))
