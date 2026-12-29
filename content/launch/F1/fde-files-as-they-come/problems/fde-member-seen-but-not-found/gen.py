import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["Asha", "Bhola Yadav", "Meena Devi", "Jos\u00e9", "\u0915\u094d\u200d\u0937\u092e\u093e", "\u0936\u094d\u200d\u092f\u093e\u092e Lal", "Yadav, Suresh", "Zo\u00eb K", "Ali Khan"]
ghosts = ["\ufeff", "\u200b"]
odd = ["\u00a0", "\u202f", "\t", " ", "  "]


def dirty(word, much):
    out = ""
    for ch in word:
        if ch == " " and rng.random() < much:
            out += rng.choice(odd) + (rng.choice(odd) if rng.random() < 0.3 else "")
        else:
            out += ch
        if rng.random() < much * 0.08:
            out += "\u200b"
    if rng.random() < much * 0.5:
        out = rng.choice(odd) + out
    if rng.random() < much * 0.5:
        out += rng.choice(odd)
    if rng.random() < much * 0.3:
        out = rng.choice(ghosts) + out
    return out


print(t)
for _ in range(t):
    much = {"clean": 0.05, "mix": 0.5, "joined": 0.15, "dirty": 0.9}[kind]
    codes = ["V%d %03d" % (rng.randint(1, 9), rng.randint(1, 30)) for _ in range(rng.randint(0, n))]
    rows = []
    for i, code in enumerate(codes):
        if rng.random() < 0.12:
            rows.append(rng.choice(["", " ", "\u00a0", "\ufeff", "\u200b \t"]))
        row = dirty(code, much) + "," + dirty(rng.choice(names), much)
        if kind == "joined" and rng.random() < 0.3:
            row = "\ufeff" + row
        rows.append(row)
    text = ("\ufeff" if rng.random() < 0.6 else "") + "\n".join(rows) + rng.choice(["", "\n"])
    typed = rng.sample(codes, min(len(codes), 6)) + ["V9 999"] * rng.randint(0, 1)
    print(json.dumps({"text": text, "typed": typed}))
