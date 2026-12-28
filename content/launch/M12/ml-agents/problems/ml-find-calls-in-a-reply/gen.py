import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, size, kind = A[0], A[1], A[2], A[3]
NAMES = ["search", "book", "pay", "seat_map", "a", "_x"]
TALK = ["ok", "let me see", "mail me@desk", "{note}", "}", "@", "@Book{", "@pay {", '"', "3 seats", "@pay9{", "\\", "fare is 540.", "\n"]
TEXTS = ["Pune", "a } b", "{", "}}", 'say "hi"', "back\\", '"}', "@pay{}", '@book{"n":1}', "", "\\\"", "{\"x\":1}"]


def value(deep):
    r = rng.random()
    if r < 0.45 or kind == "quotes":
        return rng.choice(TEXTS)
    if r < 0.7:
        return rng.randint(-5, 999)
    if r < 0.8:
        return rng.choice([True, None, 2.5])
    if deep > 2:
        return []
    if r < 0.9:
        return [value(deep + 1) for _ in range(rng.randint(0, 2))]
    return body(deep + 1)


def body(deep=0):
    return {rng.choice(["from", "to", "n", "b{", "c\"d"]): value(deep) for _ in range(rng.randint(0, 3))}


def call():
    s = json.dumps(body(), separators=(",", ":"))
    r = rng.random()
    bad = 0.6 if kind == "broken" else 0.2
    if r < bad / 3:
        s = s[:rng.randint(1, max(1, len(s) - 1))]
    elif r < 2 * bad / 3:
        s = s[:-1] + ",}"
    elif r < bad:
        i = rng.randint(1, len(s) - 1)
        s = s[:i] + rng.choice(['"', "}", "{", "x"]) + s[i:]
    return "@" + rng.choice(NAMES) + s


out = [str(t)]
for _ in range(t):
    want = size if kind == "full" else rng.randint(0, size)
    text = ""
    while True:
        piece = rng.choice(TALK) if rng.random() < 0.45 else call()
        piece += rng.choice(["", " "])
        if len(text) + len(piece) > want:
            break
        text += piece
    if kind == "open":
        text = "@a{" * (size // 6) + call()
        text = text[:1000]
    while "  " in text:
        text = text.replace("  ", " ")
    out.append(json.dumps(text))
print("\n".join(out))
