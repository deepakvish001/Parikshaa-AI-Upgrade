import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIELDS = ["to", "date", "travellers", "class"]
print(t)
for _ in range(t):
    chats = []
    for i in range(rng.randint(0, n)):
        replies, errors = [], rng.sample(FIELDS, rng.randint(0 if rng.random() < 0.4 else 1, 4))
        for k in range(rng.randint(1, 8)):
            if rng.random() < (0.45 if kind == "silent" else 0.12):
                replies.append(None)
                continue
            replies.append({"request": {"to": rng.choice(["Goa", "Leh", "जयपुर"]), "v": k + 1}, "errors": errors})
            if not errors:
                break
            x = rng.random()
            if x < (0.4 if kind == "stuck" else 0.12):
                errors = rng.sample(errors, len(errors))
            elif x < 0.7 and kind != "stuck":
                errors = rng.sample(errors, len(errors) - 1)
            else:
                errors = rng.sample(FIELDS, rng.randint(1, 4))
        chats.append({"id": "c%d" % (i + 1), "replies": replies})
    if rng.random() < 0.5:
        rng.shuffle(chats)
    tries = rng.randint(1, 8) if kind != "scarce" else rng.randint(2, 8)
    top = {"scarce": len(chats) * 2 + 1, "mix": len(chats) * 4 + 2}.get(kind, 200)
    print(json.dumps({"max_tries": tries, "calls": min(200, rng.randint(0, top)), "chats": chats}, ensure_ascii=False))
