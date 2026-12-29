import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from urllib.parse import quote
seed, t, n, kind = A[0], A[1], A[2], A[3]
SECRET = ["db_password", "sms_token", "lab_secret", "mail_password", "door_key", "backup_key"]
PLAIN = ["db_host", "title", "key_count", "password_days", "lab_token_url", "Db_Password", "token"]
WORDS = ["mango", "mango-tree", "tree-house", "house", "gate@7", "gate", "open sesame", "a/b", "aba", "ab", "rain+sun", "नदी", "50%", "x"]
def value():
    if kind == "short":
        return "".join(rng.choice("ab@") for _ in range(rng.randint(0, 4)))
    if rng.random() < 0.1:
        return ""
    return rng.choice(WORDS)
print(t)
for _ in range(t):
    settings = {}
    for x in rng.sample(SECRET, rng.randint(0 if kind == "mix" else 2, min(n, 6))) + rng.sample(PLAIN, rng.randint(0, 3)):
        settings[x] = value()
    values = [v for v in settings.values() if v] or ["mango"]
    lines = [k + "=" + v for k, v in settings.items() if rng.random() < 0.6]
    for _ in range(rng.randint(0, 5)):
        parts = []
        for _ in range(rng.randint(1, 4)):
            v = rng.choice(values)
            r = rng.random()
            if r < 0.35:
                parts.append(v)
            elif r < 0.6:
                parts.append(quote(v, safe=""))
            elif r < 0.7:
                parts.append(v.upper())
            elif kind == "short":
                parts.append("".join(rng.choice("ab@%40") for _ in range(rng.randint(1, 8))))
            else:
                parts.append(rng.choice(["call to 10.6.0.4 failed", "http://ward:", "@10.6.0.4/db", "mango-tree-house", " ", "wait 30 s", "त्रुटि", v[:-1]]))
        lines.append(("" if kind != "mix" or rng.random() < 0.5 else " ").join(parts)[:200])
    print(json.dumps({"settings": settings, "lines": lines[:12]}, ensure_ascii=False))
