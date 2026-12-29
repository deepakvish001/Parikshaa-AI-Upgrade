import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha Rao", "asha rao", "Asha  Rao ", "Imran Khan", "Zoë Dias", "ZOË Dias", "मीरा जोशी", "Ravi", " Ravi", "Leela Iyer", "Om", "Tara Bose"]
print(t)
for _ in range(t):
    items = []
    for _ in range(rng.randint(0, n)):
        x = rng.random()
        if kind != "babies" and x < 0.08:
            items.append(rng.choice([None, "Ravi, 34", 12, ["Om", 3], True]))
            continue
        item = {"name": rng.choice(NAMES)}
        if kind == "babies":
            item["age"] = rng.choice([0, 1, 1, 2, 17, 18, 34, 40])
        elif kind == "repeats":
            item["age"] = rng.choice([1, 8, 34, 70])
        else:
            item["age"] = rng.choice([0, 1, 2, 5, 17, 18, 34, 34, 70, 120])
        if rng.random() < (0.12 if kind != "types" else 0.4):
            item["age"] = rng.choice(["five", "34", 5.0, True, False, None, -1, 121, 3.5])
        if rng.random() < (0.05 if kind != "types" else 0.2):
            item["name"] = rng.choice(["", "  ", None, 7])
        if rng.random() < 0.04:
            del item[rng.choice(["name", "age"])]
        if item.get("age") in (0, 1) and rng.random() < 0.9 or rng.random() < 0.05:
            item["with"] = rng.choice(NAMES + [None, "", 4] if rng.random() < 0.3 else NAMES)
        items.append(item)
    print(json.dumps({"items": items}, ensure_ascii=False).replace("  ", " \\u0020"))
