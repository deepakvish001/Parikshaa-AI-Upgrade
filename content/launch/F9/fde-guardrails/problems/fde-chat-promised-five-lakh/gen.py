import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
def commas(v):
    s = str(v)
    r = rng.random()
    if r < 0.4 or len(s) < 4:
        return s
    if r < 0.6:
        return "{:,}".format(v)
    head, tail = s[:-3], s[-3:]
    parts = []
    while head:
        parts.insert(0, head[-2:])
        head = head[:-2]
    return ",".join(parts + [tail])
def amount():
    sign = rng.choice(["Rs ", "Rs. ", "\u20b9", "\u20b9 ", "Rs", "Rs."])
    r = rng.random()
    if kind == "lakhs" or r < 0.45:
        zeros, word = rng.choice([(5, "lakh"), (5, "lakhs"), (7, "crore"), (7, "crores")])
        a = rng.randint(1, 9)
        d = rng.choice(["", "5", "%02d" % rng.randint(1, 99), "%02d" % rng.randint(1, 99)])
        return sign + str(a) + ("." + d if d else "") + " " + word, int(str(a) + d.ljust(zeros, "0"))
    v = rng.choice([500, 5000, 25000, 80000, 100000, 300000, 500000, rng.randint(1, 999999)])
    return sign + commas(v), v
def span():
    k, (word, h) = rng.randint(1, 30), rng.choice([("hour", 1), ("day", 24), ("week", 168)])
    if rng.random() < 0.3:
        k = rng.choice([24, 48, 72, 2, 3, 7, 14])
    return "%d %s" % (k, word + ("" if k == 1 else "s")), k * h
print(t)
for _ in range(t):
    facts, reply = {"rupees": [], "hours": []}, []
    for _ in range(rng.randint(0 if rng.random() < 0.1 else 1, n)):
        s = rng.choice(["We pay", "Your cover is", "Policy 88121 of 2026 allows", "Ren\u00e9e said", "The hospital asked for"])
        for _ in range(rng.randint(0, 3)):
            r = rng.random()
            text, v = amount() if r < 0.6 else span()
            key = "rupees" if r < 0.6 else "hours"
            q = rng.random()
            if q < (0.35 if kind != "true" else 0.85):
                facts[key].append(v)
            elif q < 0.6:
                facts[key].append(rng.choice([v + 1, v * 10, v // 10 + 1, v * 24]))
            s += rng.choice([" ", " up to ", " and ", ", then ", " ("]) + text
            if s.count("(") > s.count(")"):
                s += ")"
        reply.append(s + (rng.choice(["?", "?", ".", "!"]) if kind == "asks" else rng.choice([".", ".", ".", "!", "?"])))
    if reply and rng.random() < 0.1:
        reply[-1] = reply[-1][:-1]
    text = " ".join(reply)
    while len(text) > 1500:
        reply.pop()
        text = " ".join(reply)
    for k in facts:
        rng.shuffle(facts[k])
        facts[k] = facts[k][:20]
    print(json.dumps({"reply": text, "facts": facts}))
