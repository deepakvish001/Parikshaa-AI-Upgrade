import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["bail", "bailiff", "rent", "rental", "deed", "order", "stay", "appeal", "notice", "land", "landlord", "cheque", "will", "tax"]
GROUPS = ["@partners", "@interns", "@criminal", "@tax", "@property"]
NAMES = ["meera", "rohan", "zoë", "farida", "vikram"]
print(t)
for _ in range(t):
    person = {"name": rng.choice(NAMES), "groups": rng.sample(GROUPS, rng.randint(0, 2))}
    if kind == "intern":
        person = {"name": "meera", "groups": ["@interns"]}
    files = []
    count = n if kind == "full" else rng.randint(0, n)
    for i in rng.sample(range(1, 3 * n + 9), count):
        f = {"id": "F-%d" % i, "text": " ".join(rng.choice(WORDS) for _ in range(rng.randint(1, 9)))}
        if kind == "intern":
            low = rng.random() < 0.4
            f["readers"] = ["@partners"] + (["@interns"] if low else [])
            if low:
                f["text"] = " ".join(rng.choice(WORDS[:4]) for _ in range(2))
        else:
            f["readers"] = rng.sample(GROUPS + NAMES, rng.randint(1, 4))
        x = rng.random()
        if x < 0.08:
            del f["readers"]
        elif x < 0.16:
            f["readers"] = None
        elif x < 0.2:
            f["readers"] = []
        files.append(f)
    words = [rng.choice(WORDS) for _ in range(rng.randint(1, 6))]
    print(json.dumps({"person": person, "words": words, "k": rng.randint(1, 20 if kind == "full" else 5), "files": files}, ensure_ascii=False))
