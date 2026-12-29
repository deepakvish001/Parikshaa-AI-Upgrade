import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
low = "abcdefghijklmnopqrstuvwxyz"
def digits(k):
    return "".join(rng.choice("0123456789") for _ in range(k))
def phone():
    a, b = rng.choice("6789") + digits(4), digits(5)
    return rng.choice(["", "", "+91", "+91 ", "+91-", "0", "91"]) + a + rng.choice(["", "", " ", "-", "  ", "."]) + b
def pan():
    p = "".join(rng.choice(low) for _ in range(5)) + digits(4) + rng.choice(low)
    return rng.choice([p, p.upper(), p.upper(), p.title(), p + rng.choice(low), "7" + p])
def email():
    who = rng.choice(["meera", "r.k", "om_1", "a+b", "Zo\u00eb", rng.choice("6789") + digits(9), "abcde1234f"])
    return who + "@" + rng.choice(["post.in", "mail.co.in", "okpay", "post-box.in", "post..in", "post.in."])
def number():
    return rng.choice(["CLM-", "", "POL/"]) + digits(rng.choice([6, 9, 11, 12, 14, 16]))
words = ["my claim", "is", "pending", "call me on", "Rs 5,000", "\u20b912,500", "cashless?", "policy", "(father)", "Ren\u00e9e", "ward 12", "24x7", "@", "+91"]
print(t)
for _ in range(t):
    parts = []
    for _ in range(rng.randint(1, n)):
        r = rng.random()
        if kind == "phones":
            parts.append(phone() if r < 0.6 else number() if r < 0.8 else rng.choice(words))
        elif kind == "mails":
            parts.append(email() if r < 0.7 else phone())
        elif kind == "pans":
            parts.append(pan() if r < 0.7 else rng.choice(words))
        else:
            parts.append(phone() if r < 0.2 else email() if r < 0.4 else pan() if r < 0.55 else number() if r < 0.65 else rng.choice(words))
    text = parts[0]
    for p in parts[1:]:
        text += rng.choice([" ", " ", " ", ", ", ". ", ": ", "/", "(", "\n"]) + p
    print(json.dumps({"text": (text + rng.choice(["", ".", "!", " "]))[:400]}).replace("  ", " \\u0020").replace("  ", " \\u0020"))
