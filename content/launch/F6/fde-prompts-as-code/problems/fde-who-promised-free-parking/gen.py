import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["parking", "menu", "welcome", "refund"]
TEXTS = ["Parking is free.", "Parking costs 50 rupees a car.", "Say that the office will call.", "Be polite and short.", "Be polite and short. ", "विनम्र रहो.", "Never promise a price.", ""]
print(t)
for _ in range(t):
    steps, saved, used = [], {}, []
    names = NAMES[: 1 if kind == "one" else rng.randint(1, 4)]
    for _ in range(rng.randint(1, n)):
        name = rng.choice(names)
        have = saved.setdefault(name, [])
        what = rng.choices(["save", "go_live", "use", "source", "answers"], [2, 3, 4, 3, 2] if kind != "again" else [2, 3, 6, 3, 2])[0]
        if what == "save" or (what in ("go_live", "answers") and not have):
            text = rng.choice(TEXTS[:4] if kind == "one" else TEXTS)
            if text not in have:
                have.append(text)
            steps.append(["save", name, text])
        elif what == "go_live":
            steps.append([what, name, rng.randint(1, len(have))])
        elif what == "use":
            a = "a" + str(rng.randint(1, 4 if kind == "again" else 40))
            used.append(a)
            steps.append([what, a, name])
        elif what == "source":
            steps.append([what, rng.choice(used) if used and rng.random() < 0.9 else "a99"])
        else:
            steps.append([what, name, rng.randint(1, len(have))])
    print(json.dumps(steps, ensure_ascii=False))
