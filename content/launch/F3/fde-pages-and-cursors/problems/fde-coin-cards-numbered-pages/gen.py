import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
THINGS = ["Copper half anna", "Silver rupee", "Lead coin with a bull", "Temple token", "Gold fanam", "\u0938\u093f\u0915\u094d\u0915\u093e", "Broken paisa"]
print(t)
for case in range(t):
    pages, no = [], rng.randint(100, 900)
    for _ in range(rng.randint(0 if kind != "long" else n, n)):
        dark = kind == "dark" and rng.random() < 0.5 or rng.random() < 0.15
        page = []
        for _ in range(rng.randint(1, 20 if kind == "long" else 5)):
            no += rng.randint(1, 3)
            card = {"no": "C-%d" % no, "title": rng.choice(THINGS)}
            r = rng.random()
            if dark:
                r = 0.6 + 0.4 * r
            if r < 0.6:
                card["public"] = True
            elif r < 0.8 and kind != "old":
                card["public"] = False
            elif r < 0.9:
                card["public"] = None
            page.append(card)
        pages.append(page)
    print(json.dumps({"pages": pages}))
