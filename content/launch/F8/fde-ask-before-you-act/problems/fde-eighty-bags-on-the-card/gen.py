import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def args():
    a = {"mill": rng.choice(["Kisan Sugar", "Shree Dal Mill"]), "bags": rng.choice([1, 0, 80])}
    if rng.random() < 0.6:
        a["on_credit"] = rng.choice([True, False])
    if rng.random() < 0.4:
        a["note"] = rng.choice([None, "", "gate 2"])
    if rng.random() < 0.6:
        a["lines"] = [{"item": rng.choice(["sugar", "toor dal", "चीनी"]), "rate": rng.choice([418000, 1])} for _ in range(rng.randint(0, 3))]
    return a


def bend(a):
    a = json.loads(json.dumps(a))
    r = rng.randint(0, 7)
    if r == 0:
        a["bags"] = str(a["bags"])
    elif r == 1:
        a["bags"] = {0: False, 1: True}.get(a["bags"], 800)
    elif r == 2:
        if "note" in a and a["note"] is None:
            del a["note"]
        else:
            a["note"] = None
    elif r == 3 and a.get("lines"):
        a["lines"].reverse()
    elif r == 4 and a.get("lines"):
        a["lines"][0]["rate"] = True
    elif r == 5 and "on_credit" in a:
        a["on_credit"] = int(a["on_credit"])
    elif r == 6:
        a["mill"] = a["mill"].strip() + rng.choice([" ", "s"])
    else:
        a["rush"] = rng.choice([None, True])
    return a


def shuffled(a):
    names = list(a)
    rng.shuffle(names)
    return {k: a[k] for k in names}


print(t)
for _ in range(t):
    cards = {"Y%d" % (i + 1): {"tool": rng.choice(["place_order", "hold_stock"]), "args": args()} for i in range(rng.randint(0, max(1, n // 2)))}
    calls = []
    for _ in range(rng.randint(0, n)):
        if not cards or rng.random() < 0.1:
            calls.append({"yes": rng.choice([None, "Y99"]), "tool": "place_order", "args": args()})
            continue
        y = rng.choice(list(cards))
        c = cards[y]
        a = c["args"]
        for _ in range(rng.choice([1, 1, 2]) if rng.random() < (0.75 if kind == "bent" else 0.4) else 0):
            a = bend(a)
        tool = c["tool"] if rng.random() < 0.92 else "pay_advance"
        calls.append({"yes": y, "tool": tool, "args": shuffled(a)})
    print(json.dumps({"cards": cards, "calls": calls}))
