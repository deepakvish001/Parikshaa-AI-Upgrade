import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GUEST = ["Hello", "And the stage?", "We are more now", "Same as my sister's, please", "क्या लाइट का खर्च अलग है?", "OK", "My uncle comes with a wheelchair, is there a lift near the stage?"]
HELPER = ["Yes, that is possible.", "The office will call.", "The lights are 8000 rupees, the sound is 12000 and the stage is free.", "Noted."]
FACTS = {"date": ["12 May", "14 May", "2 June"], "guests": ["300", "450"], "hall": ["Lotus Lawn", "the small hall on the first floor behind the garden"], "food": ["veg", "veg, and jain food for forty people"], "name": ["Zoë"]}
print(t)


def tokens(x):
    return 3 + (len(x) + 3) // 4


for _ in range(t):
    turns = []
    for i in range(2 * rng.randint(0, n) + 1):
        facts = {}
        if rng.random() < (0.7 if kind == "facts" else 0.25) and (i % 2 == 0 or rng.random() < 0.2):
            for f in rng.sample(list(FACTS), rng.randint(1, 4 if kind == "facts" else 2)):
                facts[f] = rng.choice(FACTS[f])
        text = rng.choice(HELPER if i % 2 else GUEST)
        if kind == "facts" and facts and rng.random() < 0.5:
            text = "OK"
        turns.append({"role": "assistant" if i % 2 else "user", "content": text, "facts": facts})
    system = rng.choice(["You answer for Lotus Lawn.", "Be short.", ""])
    total = tokens(system) + sum(tokens(x["content"]) for x in turns)
    if kind == "tight":
        limit = total - rng.randint(-1, 12)
    else:
        limit = rng.randint(8, total + 5)
    print(json.dumps({"system": system, "turns": turns, "limit": max(1, limit)}, ensure_ascii=False))
