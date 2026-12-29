import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TOPIC = {"food": ["jain", "sweets", "paneer", "live", "counter", "caterer", "own"], "access": ["lift", "wheelchair", "stairs", "parking", "cars"],
         "money": ["advance", "refund", "price", "discount", "gst"], "music": ["dj", "band", "till", "late", "dhol"]}
ANY = ["hall", "wedding", "guests", "12", "may", "sangeet", "मेहंदी", "possible"]
LITTLE = ["the", "is", "for", "do", "you", "kya", "hai", "and"]
print(t)


def ask(topic, size):
    w = rng.choices(TOPIC[topic] + ANY, k=size)
    for _ in range(rng.randint(0, 2)):
        w.insert(rng.randint(0, len(w)), rng.choice(LITTLE))
    if rng.random() < 0.5 and w:
        w[0] = w[0].title()
    return " ".join(w)[:299] + rng.choice(["", "?", "!"])


for _ in range(t):
    topic = rng.choice(list(TOPIC))
    question = ask(topic, rng.randint(1, 5))
    if rng.random() < 0.03:
        question = rng.choice(["", "Is the?"])
    library, ids = [], rng.sample(range(1, 999), rng.randint(0, n))
    for i in ids:
        mine = topic if rng.random() < (0.8 if kind == "onekind" else 0.4) else rng.choice(list(TOPIC))
        if library and rng.random() < (0.45 if kind == "repeat" else 0.1):
            w = rng.choice(library)["text"].strip("?!").split()
            rng.shuffle(w)
            text = " ".join(w) + "?"
        else:
            text = ask(mine, rng.randint(12, 30) if kind == "long" and rng.random() < 0.5 else rng.randint(1, 5))
        library.append({"id": i, "day": rng.randint(1, 4 if kind != "long" else 400), "kind": mine, "text": text})
    print(json.dumps({"question": question, "library": library, "k": rng.randint(1, 5), "per_kind": rng.randint(1, 3)}, ensure_ascii=False))
