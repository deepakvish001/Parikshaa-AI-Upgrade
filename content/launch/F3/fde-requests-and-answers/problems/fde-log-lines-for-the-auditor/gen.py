import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TEXTS = ["call 9820011111 after six", "9820011111", "0123456789012", "wants 2BHK", "982001111", "आशा से बात 9820011111", "a 9820011111, b 9820022222", "unit 1104", ""]
OPEN = ["project_name", "remark", "budget", "unit", "tokens", "visits", "Key2"]
SECRET = ["name", "phone", "email", "pan", "token", "key", "Phone", "EMAIL", "Name"]


def value(depth):
    r = rng.random()
    if depth > 0 and r < 0.3:
        return thing(depth - 1)
    if depth > 0 and r < 0.45:
        return [value(depth - 1) for _ in range(rng.randint(0, 3))]
    return rng.choice([None, 0, 7500000, True, rng.choice(TEXTS), rng.choice(TEXTS), rng.choice(TEXTS)])


def thing(depth):
    out = {}
    for _ in range(rng.randint(0, n)):
        r = rng.random()
        out[rng.choice(SECRET if r < 0.45 else OPEN)] = None if r < 0.1 else value(depth)
    return out


print(t)
for _ in range(t):
    pieces = []
    for _ in range(rng.randint(0, 4)):
        pieces.append(rng.choice(["phone=9820011111", "Key=drawer-7", "token=", "email", "email=a%40b.example", "project=Sky%20Line", "q=a+b", "monkey=1", "phone=1=2", "", "pan=x", "bhk=2"]))
    url = "https://sales.builder.example/enquiries" + (rng.choice(["", "/77"])) + ("?" + "&".join(pieces) if rng.random() < 0.8 else "")
    headers = []
    for _ in range(rng.randint(0, 4)):
        name, v = rng.choice([("Authorization", "Bearer drawer-7"), ("Authorization", "drawer-7"), ("Authorization", "Desk id=4, sign=ab"), ("Cookie", "desk=a1; visit=2"), ("X-Api-Key", "drawer-7"), ("X-Request-Id", "pune-71"), ("Content-Type", "application/json"), ("X-Key-Age", "4 days")])
        headers.append([rng.choice([name, name, name.lower(), name.upper()]), v])
    r = rng.random()
    if kind != "deep" and r < 0.15:
        body = None
    elif kind != "deep" and r < 0.35:
        body = rng.choice(["", "phone=9820011111&unit=4", "9820011111", '"9820011111"', "null", '{"phone": "98200', "<h1>आशा</h1>"])
    else:
        body = json.dumps(thing(3) if rng.random() < 0.7 else [thing(2) for _ in range(rng.randint(0, 3))], ensure_ascii=rng.random() < 0.5)
    if body is not None and len(body) > 4000:
        body = "[]"
    print(json.dumps({"method": rng.choice(["GET", "POST", "PATCH"]), "url": url, "headers": headers, "body": body}))
