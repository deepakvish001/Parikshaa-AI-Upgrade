import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
low = "abcdefghijklmnopqrstuvwxyz"
def digits(k):
    return "".join(rng.choice("0123456789") for _ in range(k))
def write(kindof, v):
    if kindof == "PHONE":
        return rng.choice(["", "", "+91", "+91 ", "+91-"]) + v[:5] + rng.choice(["", " ", "-"]) + v[5:]
    return rng.choice([v, v, v.upper(), v.title()])
print(t)
for _ in range(t):
    many = kind == "many"
    pool = [("PHONE", rng.choice("6789") + digits(9)) for _ in range(12 if many else 3)]
    pool += [("EMAIL", rng.choice(["meera", "r.k", "om_1", "a+b"]) + "@" + rng.choice(["post.in", "mail.co.in"])) for _ in range(2)]
    pool += [("PAN", "".join(rng.choice(low) for _ in range(5)) + digits(4) + rng.choice(low)) for _ in range(2)]
    def tag(top):
        k = rng.choice(["PHONE", "PHONE", "PHONE", "EMAIL", "PAN"])
        s = "[%s_%d]" % (k, rng.randint(1, top))
        return rng.choice([s, s, s, s.lower(), s.title()])
    fill = ["my claim", "is pending", "call", "or", "Ren\u00e9e", "\u20b95,000", "CLM-88123400112233", "[note]", "[PHONE_]", "[phone 1]", "please", "ward 12"]
    messages, replies = [], []
    for _ in range(rng.randint(1, n)):
        def line_(p_real, p_tag, top, size):
            parts = []
            for _ in range(rng.randint(0 if rng.random() < 0.1 else 1, size)):
                r = rng.random()
                parts.append(write(*rng.choice(pool)) if r < p_real else tag(top) if r < p_real + p_tag else rng.choice(fill))
            text = ""
            for p in parts:
                text += p + rng.choice([" ", " ", ", ", ". ", "; ", "\n"])
            return text.strip()[:480]
        messages.append(line_(0.6, 0.25 if kind == "typed" else 0.04, 3, 12 if many else 5))
        replies.append(line_(0.3 if kind == "made_up" else 0.1, 0.6, 12 if many else 4, 6))
    print(json.dumps({"messages": messages, "replies": replies}))
