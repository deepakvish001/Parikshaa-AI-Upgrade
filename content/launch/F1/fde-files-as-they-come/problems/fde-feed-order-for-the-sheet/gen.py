import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def inner(depth):
    out = {}
    for key in rng.sample(["name", "phone", "rate", "code", "note", "place", "on"], rng.randint(0, 3)):
        if depth > 0 and rng.random() < (0.7 if kind == "deep" else 0.25):
            out[key] = inner(depth - 1)
        else:
            out[key] = plain()
    return out


def plain():
    return rng.choice([0, 5, 1250, "", "Asha", "Jos\u00e9", None, True, False, ["a", "b"], [], ["cash; now"]])


print(t)
for _ in range(t):
    each = rng.choice(["items", "items", "lines", "bags"])
    orders = []
    for i in range(rng.randint(0, n)):
        order = {"id": 70 + i}
        depth = 4 if kind == "deep" else 1
        if rng.random() < 0.8:
            order["buyer"] = rng.choice([inner(depth), inner(depth), None, {}, {"centre": "Rampur", "contact": {"name": "Asha"}}])
        if rng.random() < 0.6:
            order["tags"] = rng.sample(["urgent", "cash", "June"], rng.randint(0, 3))
        if rng.random() < 0.5:
            order["paid"] = rng.choice([True, False])
        gone = 0.6 if kind == "empty" else 0.2
        if rng.random() < gone:
            if rng.random() < 0.6:
                order[each] = rng.choice([[], None])
        else:
            order[each] = []
            for _ in range(rng.randint(1, 4)):
                item = {"sku": rng.choice(["CF", "MM", "DF"])}
                if rng.random() < 0.8:
                    item["count"] = rng.choice([0, 1, 4, 12])
                if rng.random() < 0.4:
                    item["tax"] = inner(depth)
                order[each].append(item if rng.random() < 0.93 else {})
        if rng.random() < 0.15:
            order["kit"] = {each: ["x", "y"]}
        keys = list(order)
        rng.shuffle(keys)
        orders.append({key: order[key] for key in keys})
    print(json.dumps({"orders": orders, "each": each}))
