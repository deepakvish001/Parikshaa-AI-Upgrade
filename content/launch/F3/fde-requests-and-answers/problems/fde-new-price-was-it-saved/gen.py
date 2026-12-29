import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NOTES = ["corner flat", "park view", "Zoë's hold", "नया दाम"]


def field():
    name = rng.choice(["price", "price", "floor", "facing", "note", "parking"])
    value = {"price": rng.randint(20000000, 99999999) * 10, "floor": rng.randint(0, 30), "facing": rng.choice(["east", "west"]), "note": rng.choice(NOTES), "parking": rng.choice([0, 1, 2])}[name]
    return name, value


print(t)
for _ in range(t):
    flat = {"unit": "A-%d" % rng.randint(101, 999), "price": rng.randint(20000000, 99999999) * 10}
    for _ in range(rng.randint(0, 3)):
        k, v = field()
        flat[k] = v
    now, saves = dict(flat), []
    for i in range(rng.randint(1, n)):
        change = dict(field() for _ in range(rng.randint(1, 3)))
        status = rng.choice({"silent": [204, 204, 500, 502], "theirs": [200, 200, 204, 409]}.get(kind, [200, 200, 204, 204, 202, 400, 409, 422, 500, 503]))
        body = ""
        if status == 200:
            now = {**now, **change}
            if rng.random() < 0.5:
                now["price"] = now["price"] // 100000 * 100000
            if rng.random() < 0.4:
                now.pop(rng.choice(["note", "facing", "parking"]), None)
            body = json.dumps(now)
        elif status == 204:
            now = {**now, **change}
        elif rng.random() < 0.5:
            body = rng.choice(['{"error": "price is locked"}', '{"price": 0}', "Busy", "<h1>Busy</h1>"])
        saves.append({"change": change, "status": status, "body": body})
    print(json.dumps({"flat": flat, "saves": saves}))
