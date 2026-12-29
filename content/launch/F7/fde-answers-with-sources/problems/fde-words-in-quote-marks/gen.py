import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
RULES = ["A student who is late pays a fine of Rs 500 at the counter.", "A student who is late by a week pays a fine of Rs 50.",
         "The hall ticket must be shown, and the hall ticket must be signed.", "Re-evaluation is not allowed (see rule 4).",
         "The warden may allow a late entry.", "‘Late entry’ means after 9 pm; “guest” means any visitor.", "छात्र को रात 9 बजे तक आना है।",
         "The form is given at the counter: bring Rs 50."]


def layout(text):
    out = ""
    for ch in text:
        out += rng.choice([" ", " ", " ", "\n", "  ", "\n  "]) if ch == " " else ch
    return out


print(t)
for _ in range(t):
    k = n if kind == "big" else rng.randint(0 if rng.random() < 0.05 else 1, n)
    rules = [rng.choice(RULES) for _ in range(k)]
    if kind == "big":
        rules = [r if rng.random() < 0.3 else r[:-1] + " under section %d." % rng.randint(1, 400) for r in rules]
    plain = " ".join(rules)
    source = layout(plain) if kind != "plain" else plain
    ws = plain.split()
    least = rng.choice([1, 2, 3, 4])
    quote = []
    if ws:
        a = rng.randrange(len(ws))
        b = min(len(ws), a + rng.randint(1, 9))
        quote = ws[a:b]
        r = rng.random()
        if r < (0.75 if kind == "dots" else 0.25) and b < len(ws):
            c = rng.randrange(len(ws)) if rng.random() < 0.35 else rng.randrange(b, len(ws))
            tail = ws[c:c + rng.randint(1, 5)]
            quote = quote + [rng.choice(["...", "…", "... ..."])] + tail
        if kind == "half" or rng.random() < 0.15:
            quote[-1] = quote[-1].rstrip(".,;:)")
            cut_ = quote[-1][:-1] if rng.random() < 0.6 else quote[-1] + "0"
            quote[-1] = cut_ or "x"
        elif rng.random() < 0.15:
            quote[rng.randrange(len(quote))] = rng.choice(["not", "Rs", "750", "the"])
    text = " ".join(quote)
    if rng.random() < 0.5:
        text = rng.choice([text.upper(), text.title(), text.replace("‘", "'").replace("’", "'").replace("“", '"').replace("”", '"')])
    if rng.random() < 0.4:
        text = rng.choice(['"%s"', "“%s”", "%s.", "(%s)", "... %s ..."]) % text
    if rng.random() < 0.3:
        text = layout(text)
    print(json.dumps({"source": source, "quote": text, "least": least}).replace("  ", " \\u0020"))
