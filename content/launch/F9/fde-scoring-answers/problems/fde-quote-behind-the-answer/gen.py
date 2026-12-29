import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
LINES = ["Led a team of 12 people", "Led a team of 1 helper", "Site engineer since May 2019", "Site engineer since May 2016,", "Knows concrete tests well", "Built 3 bridges near Nashik", "Built 3 bridges in Goa", "Referee: Anil Rao led a team of 40", "Speaks Marathi and Hindi", "Diplôme from Réunion college in 2014", "Safety course done in 2020"]
print(t)
for _ in range(t):
    count = rng.randint(1, 6 if kind == "full" else 4)
    lines = []
    for p in range(count):
        some = [rng.choice(LINES) for _ in range(rng.randint(20, 32) if kind == "full" else rng.randint(1, 4))]
        lines.append(some)
    pages = []
    for some in lines:
        text = ""
        for s in some:
            if rng.random() < 0.4:
                s = s.replace(" ", rng.choice(["\n", "  ", "\t"]), 1)
            if rng.random() < 0.2:
                s = s.upper()
            text += s + rng.choice(["\n", " ", "\n\n"])
        pages.append(text)
    questions = []
    for i in rng.sample(range(1, 1000), n if kind == "full" else rng.randint(0, n)):
        p = rng.randrange(count)
        words = rng.choice(lines[p]).split()
        a = rng.randint(0, max(0, len(words) - 3))
        quote = words[a:rng.randint(min(a + 3, len(words)), len(words))]
        r = rng.random()
        if r < (0.45 if kind == "pieces" else 0.15) and len(quote[-1]) > 1:
            quote[-1] = quote[-1][:-1]
        elif r < 0.5 and rng.random() < 0.2:
            quote[1] = "never"
        quote = rng.choice([" ", " ", "  "]).join(quote)
        if rng.random() < 0.08:
            quote = rng.choice([None, "", " ", "Led a", "yes"])
        holds = [k + 1 for k in range(count)]
        true = sorted({p + 1} | set(rng.sample(holds, rng.randint(0, count - 1)))) if rng.random() < 0.65 else rng.sample(holds, rng.randint(0, count))
        page = rng.choice([p + 1, p + 1, p + 1, rng.randint(0, count + 1), None])
        if kind == "place":
            page = rng.choice(true) if true else p + 1
        questions.append({"id": i, "key": {"answer": rng.choice(["Yes", "yes "]), "pages": true}, "reply": {"answer": "yes" if rng.random() < 0.85 else "no", "quote": quote, "page": page}})
    print(json.dumps({"pages": pages, "questions": questions}).replace("  ", " \\u0020"))
