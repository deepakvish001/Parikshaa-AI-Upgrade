import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["late", "cold", "missing", "spilt", "payment", "unsafe_food"]
print(t)
for _ in range(t):
    size = n if kind == "big" else rng.randint(0, n)
    limit = rng.choice([1, 2, 3]) if kind != "big" else rng.choice([3, 10])
    events, ids, asked, done = [], [], [], []
    p_danger = 0.02 if kind == "big" else 0.12 if kind != "twice" else 0.25
    for i in range(size):
        x = rng.random()
        if not ids or x < 0.35:
            cid = "M-%d" % (len(ids) + 1)
            to = "new" if rng.random() < (0.8 if kind != "mix" else 0.6) else "old"
            ids.append(cid)
            asked.append((cid, to))
            events.append({"do": "came", "id": cid, "to": to})
        elif x < 0.65:
            # an answer, sometimes late, sometimes a second one
            cid, to = asked.pop(rng.randrange(len(asked))) if asked and rng.random() < 0.85 else (rng.choice(ids), rng.choice(["new", "old"]))
            events.append({"do": "sorted", "id": cid, "by": to, "kind": rng.choice(names)})
            done.append(cid)
            if kind == "late" or rng.random() < 0.4:
                asked.append((cid, "old"))
        elif x < 1 - p_danger:
            pool = done if done and rng.random() < 0.7 else ids
            if rng.random() < 0.5:
                events.append({"do": "closed", "id": rng.choice(pool)})
            else:
                cid = rng.choice(ids[-4:])
                events.append({"do": "sorted", "id": cid, "by": rng.choice(["new", "new", "old"]), "kind": rng.choice(names)})
                done.append(cid)
        else:
            pool = done if done and rng.random() < 0.85 else ids
            cid = pool[-1] if kind == "twice" and rng.random() < 0.6 else rng.choice(pool)
            events.append({"do": "danger", "id": cid})
    print(json.dumps({"events": events, "limit": limit}))
