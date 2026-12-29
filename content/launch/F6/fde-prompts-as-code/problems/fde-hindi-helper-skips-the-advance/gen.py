import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
IDS = ["greeting", "advance", "parking", "refund", "menu", "music", "rooms", "closing", "decorator", "lift"]
EN = ["Greet the guest.", "Ask for the advance.", "The hall is", "on", "Write", "when the guest agrees.", "Be short."]
HI = ["Namaste kaho.", "Advance maango.", "हॉल का नाम", "ko", "Likho", "jab guest haan kahe.", "Chhota likho."]
PLACES = ["{date}", "{hall}", "{guest_name}", "{advance}"]
SIGNS = ["[BOOK]", "[CALL]", "[STOP]"]
ODD = ["{Date}", "[book]", "{ hall }", "[]", "{}", "[BOOK", "{date2}", "[A B]"]
print(t)


def text(words, marks):
    line = rng.sample(words, rng.randint(1, 4)) + marks
    rng.shuffle(line)
    return " ".join(line)


for _ in range(t):
    ids = [i + ("" if k == 0 else str(k)) for k in range(6) for i in IDS]
    english, hindi = [], []
    for i in rng.sample(ids[: max(10, n)], rng.randint(0, min(n, 60))):
        v = rng.randint(1, 9)
        places, signs = rng.sample(PLACES, rng.randint(0, 3)), rng.sample(SIGNS, rng.randint(0, 2))
        english.append({"id": i, "version": v, "text": text(EN, places + signs + ([rng.choice(ODD)] if kind == "odd" else []))})
        if rng.random() < 0.1:
            continue
        bad = 0.05 if kind == "good" else 0.25
        p, s = list(places), list(signs)
        if p and rng.random() < bad:
            p.pop()
        if rng.random() < bad / 2:
            p.append(rng.choice(PLACES))
        if s and rng.random() < bad:
            s.pop()
        if rng.random() < bad / 2:
            s.append(rng.choice(SIGNS))
        if p and rng.random() < 0.4:
            p.append(rng.choice(p))
        body = text(HI, p + s + ([rng.choice(ODD)] if kind == "odd" else []))
        if rng.random() < 0.06:
            body = rng.choice(["", " "])
        hindi.append({"id": i, "of": v if rng.random() > bad else rng.randint(1, 9), "text": body})
    for i in rng.sample(["festival", "tent", "old_offer"], rng.choice([0, 0, 1, 2]) if len(hindi) < 58 else 0):
        hindi.append({"id": i, "of": 1, "text": rng.choice(["", "Tyohaar ka offer {date}"])})
    rng.shuffle(hindi)
    print(json.dumps({"english": english, "hindi": hindi}, ensure_ascii=False))
