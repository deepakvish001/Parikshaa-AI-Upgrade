import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = ["name", "date", "hall", "guests", "phone", "advance", "note", "lowest_price", "gate_code"]
SAY = ["My number is", "Please call", "ID", "card", "and", "or my brother", "for 300 guests on 12-05-2027", "bill 48213", "धन्यवाद", "at 18:30", "HL"]
print(t)


def digits(size, first="123456789"):
    return rng.choice(first) + "".join(rng.choice("0123456789") for _ in range(size - 1))


def write(what, number):
    size = 5 if what == "phone" else 4
    parts = [number[i:i + size] for i in range(0, len(number), size)]
    out = parts[0]
    for p in parts[1:]:
        out += (rng.choice(["", " ", "-"]) if kind == "mixed" else rng.choice(["", " "])) + p
    if what == "phone" and rng.random() < 0.35:
        out = "+91" + rng.choice(["", " ", "-"]) + out
    return out


for _ in range(t):
    pool = [("phone", digits(10, "6789")) for _ in range(rng.randint(1, 4))] + [("id", digits(12)) for _ in range(rng.randint(1, 2))] + [("card", digits(16)) for _ in range(rng.randint(1, 2))]
    may_go = rng.sample(FIELDS[:7], rng.randint(0, 6))
    booking = {"name": rng.choice(["Zoë D'Souza", "Harpreet Gill", "मीना"]), "date": "12 May", "guests": rng.choice([0, 300]), "lowest_price": 45000, "gate_code": 7731}
    if rng.random() < 0.7:
        booking["phone"] = int(pool[0][1]) if rng.random() < 0.5 else write(*pool[0])
    if rng.random() < 0.4:
        booking["note"] = "ask " + write(*rng.choice(pool))
    if rng.random() < 0.3:
        booking["hall"] = None
    steps, made = [], 0
    for _ in range(rng.randint(1, n)):
        if steps and rng.random() < 0.4:
            bits = ["OK,"]
            for _ in range(rng.randint(0, 3)):
                k = rng.choice(["phone", "phone", "id", "card"])
                bits += [rng.choice(["call", "for", "and"]), "[%s %d]" % (k, rng.randint(1, 5 if kind == "guess" and rng.random() < 0.4 else 1))]
            steps.append(["answer", " ".join(bits)])
            continue
        bits = []
        for _ in range(rng.randint(1, 5)):
            bits.append(rng.choice(SAY))
            if rng.random() < 0.6:
                bits.append(write(*rng.choice(pool)))
            if kind == "near" and rng.random() < 0.6:
                x = rng.choice(pool)
                bits.append(rng.choice([write(*x) + "7", "3" + x[1], x[1][:-1], digits(10, "12345"), digits(18), write(*x).replace(" ", "/") + "/1"]))
        steps.append(["prompt", booking, (" ".join(bits))[:500]])
    print(json.dumps({"may_go": may_go, "steps": steps}, ensure_ascii=False))
