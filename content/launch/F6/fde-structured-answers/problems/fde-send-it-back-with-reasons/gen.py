import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GOOD = {"kind": ["flight", "train", "hotel"], "city": ["Goa", "Leh", "Zoë's Inn, Kochi", "जयपुर"], "travellers": [1, 2, 9], "date": ["2027-03-14", "2027-01-01"]}
BAD = {"kind": ["plane", None, "Hotel"], "city": ["", None, 4, " "], "travellers": ["two", 0, 10, 2.0, True, None], "date": ["14 March", "2027-3-14", None, "2027-03-14 "]}
NOT = ["Sure, a hotel in Goa!", "[1, 2]", "null", "", "{\"kind\": \"hotel\"", "\"hotel\"", "7", "[]"]


def values(name, long):
    out = [rng.choice(BAD[name]) for _ in range(rng.randint(0, long))]
    return out + [rng.choice(BAD[name] if rng.random() < 0.15 else GOOD[name])]


print(t)
for _ in range(t):
    request, fixes = {}, {}
    share = {"many": 0.8, "clean": 0.1}.get(kind, 0.45)
    for name in GOOD:
        if rng.random() < share:
            if rng.random() < 0.8:
                request[name] = rng.choice(BAD[name])
            if rng.random() < 0.9:
                fixes[name] = values(name, 3 if kind == "slow" else 1)
        else:
            request[name] = rng.choice(GOOD[name])
    if rng.random() < 0.3:
        request["note"] = rng.choice(["window", "आराम से", "- kind: none"])
    first = json.dumps(request, ensure_ascii=rng.random() < 0.5)
    if rng.random() < (0.7 if kind == "text" else 0.12):
        if rng.random() < 0.9:
            fixes["reply"] = [rng.choice(NOT) for _ in range(rng.randint(0, 2))] + [first]
        first = rng.choice(NOT)
    message = rng.choice(["2 to Goa please", "Hotel in Leh\nfrom 14 March", "जयपुर, 2 लोग", "", "Train for us"])
    print(json.dumps({"message": message, "max_tries": rng.randint(1, n), "first": first, "fixes": fixes}, ensure_ascii=False))
