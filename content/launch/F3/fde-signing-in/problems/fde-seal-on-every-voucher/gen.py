import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["Anand Dairy", "N\u0101gpur Depot", "\u0930\u093e\u092e\u0942 \u0926\u0942\u0927", "Jain & Sons", "a \"small\" shop", "back\\slash", "two\nlines", "x: y, z"]
for _ in range(t):
    r = rng.random()
    if r < (0.4 if kind == "empty" else 0.15):
        record = None
    elif r < (0.75 if kind == "empty" else 0.22):
        record = {}
    else:
        record = {}
        keys = ["voucher", "party", "paise", "date", "paid", "note", "gst", "b", "a"] + ["line_%d" % i for i in range(21)]
        for k in rng.sample(keys, rng.randint(1, min(n, 30))):
            record[k] = rng.choice([rng.randint(0, 9999999), rng.choice(names), rng.choice(names), "26/%d" % rng.randint(1, 999), True, None, ""])
    method = rng.choice(["GET", "DELETE", "get"]) if record is None else rng.choice(["POST", "PUT", "post", "Patch"])
    path = rng.choice(["/v1/vouchers", "/v1/vouchers/88", "/v1/Vouchers", "/v1/clients/C104/vouchers"])
    if rng.random() < 0.5:
        path += rng.choice(["?page=2", "?client=Jain%20%26%20Sons&page=1", "?draft="])
    secret = rng.choice(["kept-in-the-drawer", "under the blue tin", "x", "a long one " * 8, "ch\u0101bi"])
    print(json.dumps({"time": rng.choice([1, 1798515000, rng.randint(1, 2000000000)]), "tick": rng.choice([0, 1, 1, 3]), "key_id": rng.choice(["K7", "K12", "firm-a"]), "secret": secret, "request": {"method": method, "path": path, "record": record}}))
