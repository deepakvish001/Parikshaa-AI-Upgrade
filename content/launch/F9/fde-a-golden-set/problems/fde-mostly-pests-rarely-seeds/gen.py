import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
names = ["pest", "disease", "water", "price", "seed", "weather", "loan", "manure"]
print(t)
for c in range(t):
    k = rng.randint(1, 8 if n > 12 else 5)
    use = rng.sample(names, k)
    size = n if kind == "full" else rng.randint(1, n)
    if kind == "even":
        each = max(1, size // k)
        kinds = [x for x in use for _ in range(each)]
    elif kind == "skew":
        kinds = [use[0]] * size
        for x in use[1:]:
            kinds += [x] * rng.randint(1, 3)
        kinds = kinds[:n] if len(kinds) <= n else kinds[-n:]
    else:
        w = [rng.choice([1, 2, 4, 10]) for _ in use]
        kinds = rng.choices(use, w, k=size)
    days = rng.choice([1, 3, 28])
    calls = []
    for i, x in enumerate(kinds):
        at = "2026-%02d-%02dT%02d:%02d" % (rng.randint(6, 10) if kind != "same" else 7, rng.randint(1, days), rng.randint(8, 9) if kind == "same" else rng.randint(7, 19), rng.choice([0, 30]) if kind == "same" else rng.randint(0, 59))
        calls.append({"id": "C" + str(i + 1), "at": at, "kind": x})
    rng.shuffle(calls)
    m = len(set(kinds))
    least = rng.randint(0, 3) if kind != "full" else 5
    low = least * m
    places = rng.randint(low, max(low, min(2000, len(calls) + (3 if rng.random() < 0.2 else 0)))) if kind != "full" else max(low, 400)
    print(json.dumps({"places": places, "least": least, "calls": calls}))
