import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TITLES = ["mr", "mrs", "ms", "miss", "dr", "smt", "shri"]
FIRST = ["ramesh", "meena", "mridula", "drishti", "shrikant", "mrinal", "missy", "anjali", "josé", "zoë", "imran", "md", "mary-ann", "smita", "gurpreet", "om", "ali", "uma", "ravi", "msafiri", "élodie"]
LAST = ["kumar", "verma", "d'souza", "o'brien", "nair", "khan", "rao", "singh", "das", "joshi", "bose", "fernandes", "patel-shah", "dr", "ng"]
INIT = ["r", "s", "k", "a", "e", "sk", "rk", "pv", "krs", "ak", "tn", "ys", "bcg"]


def dress(w):
    return rng.choice([w, w.upper(), w.title(), w, w.capitalize()])


print(t)
for _ in range(t):
    names = []
    for _ in range(rng.randint(0, n)):
        words = []
        r = rng.random()
        if kind == "titles" or r < 0.55:
            words += [rng.choice(TITLES) for _ in range(rng.choice([1, 1, 1, 2, 2, 3]) if kind == "titles" else rng.choice([1, 1, 2]))]
        k = rng.random()
        if kind == "initials" or k < 0.35:
            words += [rng.choice(INIT) for _ in range(rng.randint(1, 3))]
        if k > 0.3:
            words.append(rng.choice(FIRST))
        if k < 0.85:
            words.append(rng.choice(LAST[:-2]))
            if rng.random() < 0.1:
                words.append(rng.choice(LAST[-2:]))
        text = rng.choice(["", "", " "])
        for i, w in enumerate(words):
            if i:
                text += rng.choice([" ", " ", ".", ". ", "  "])
            text += dress(w)
        names.append((text + rng.choice(["", "", " ", "."]))[:60])
    print(json.dumps({"names": names}, ensure_ascii=False))
