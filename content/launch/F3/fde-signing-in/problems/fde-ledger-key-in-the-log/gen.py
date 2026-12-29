import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from urllib.parse import quote
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
paths = ["/v1/clients", "/v1/clients/C104/ledgers", "/v1/vouchers", "/v1/clients/C7/cash-book", "/api_key/help"]
fields = ["page=2", "page=", "from=2026-04-01", "name=Jain%20%26%20Sons", "name=Meera+Stores", "city=N%C4%81gpur", "sort=date", "all", "q=a%2Bb", "note=", "tag=gst", "tag=tds", "eq=a=b"]
near = ["api_key_date=2026-01-05", "my_api_key=no", "apikey=old", "key=7", "API_KEY_ID=4", "q=api_key"]
keys = ["drawer7", "blue+tin/7==", "two words", "ch\u0101bi-9", "100%sure", "a&b=c", "kept-in-the-drawer", "x"]
for _ in range(t):
    pieces = [rng.choice(fields) for _ in range(rng.randint(0, n))]
    if kind == "near" or rng.random() < 0.4:
        pieces += rng.sample(near, rng.randint(1, 3))
    rng.shuffle(pieces)
    if kind == "alone" and rng.random() < 0.7:
        pieces = []
    if rng.random() < 0.88:
        k = rng.choice(keys)
        code = quote(k, safe="+" if rng.random() < 0.5 else "")
        if rng.random() < 0.08:
            code = ""
        name = rng.choice(["api_key", "api_key", "API_KEY", "Api_Key"])
        pieces.insert(rng.randint(0, len(pieces)), name + "=" + code)
    headers = {}
    if rng.random() < 0.6:
        headers["Accept"] = "application/json"
    if rng.random() < 0.3:
        headers["X-Office"] = "Pune"
    if rng.random() < (0.6 if kind == "twice" else 0.15):
        headers[rng.choice(["Authorization", "authorization", "AUTHORIZATION"])] = "Bearer from-new-script"
    url = "https://ledger.example" + rng.choice(paths) + ("?" + "&".join(pieces) if pieces else "")
    print(json.dumps({"url": url, "headers": headers}))
