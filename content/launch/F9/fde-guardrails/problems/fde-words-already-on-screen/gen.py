import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
base = ["will be paid", "will be paid today", "approved", "be paid in full", "paid", "is approved", "we promise", "a", "a a b", "100 percent", "will"]
noise = ["Your", "claim", "will", "be", "read", "unapproved", "paidup", "approve", "we", "a", "b", "100", "5", "Ren\u00e9e", "\u20b9", "is", "today", "in", "ab"]
print(t)
for _ in range(t):
    phrases = rng.sample(base, rng.randint(1, 3 if kind != "wide" else 8))
    if kind == "repeat":
        phrases = rng.sample(["a a b", "a b a b c", "will will be", "will be will be paid", "b a a"], rng.randint(1, 3))
        noise = ["a", "b", "will", "be", "a", "a", "will", "ab", "c"]
    words = []
    for _ in range(rng.randint(0 if rng.random() < 0.05 else 1, n)):
        r = rng.random()
        p = rng.choice(phrases)
        if r < (0.03 if kind in ("wide", "clean") else 0.12):
            words.append(p)
        elif r < 0.4:
            words += p.split()[:-1]
        elif r < 0.5:
            words.append(rng.choice(["un", "x", "7", ""]) + p + rng.choice(["ly", "s", "2"]))
        else:
            words.append(rng.choice(noise))
    if words and rng.random() < 0.25:
        words.append(rng.choice(phrases))
    text = ""
    for w in words:
        w = rng.choice([w, w, w, w.upper(), w.title()])
        text += w + rng.choice([" ", " ", " ", " ", ". ", ", ", "-", "  ", "\n"])
    if rng.random() < 0.7:
        text = text.rstrip(" .,-\n")
    if kind == "large" or kind == "wide":
        text = text[:290]
    pieces, i, top = [], 0, rng.choice([1, 3, 6, 12, 40])
    while i < len(text):
        k = rng.randint(1, top)
        pieces.append(text[i:i + k])
        i += k
        if rng.random() < 0.05:
            pieces.append("")
    print(json.dumps({"phrases": phrases, "pieces": pieces[:400]}).replace("  ", " \\u0020").replace("  ", " \\u0020"))
