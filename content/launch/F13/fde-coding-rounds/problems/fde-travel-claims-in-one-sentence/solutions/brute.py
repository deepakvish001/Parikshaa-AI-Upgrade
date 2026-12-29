import json


def true_count(conditions, claim):
    n = 0
    for c in conditions:
        have = claim.get(c[0])
        if c[1] == "missing":
            n += have is None
        elif have is None:
            pass
        elif c[1] == "is":
            n += have == c[2]
        elif c[1] == "is not":
            n += have != c[2]
        elif c[1] == "in":
            n += any(have == x for x in c[2])
        else:
            gap = have - c[2]
            n += gap < 0 and c[1] in ("below", "at most") or gap > 0 and c[1] in ("above", "at least") or gap == 0 and c[1][:2] == "at"
    return n


def look(rules, claim):
    for word in ("refuse", "director", "manager", "pass"):
        names = []
        for r in rules:
            if r["then"] == word and true_count(r["all"], claim) == len(r["all"]) and true_count(r.get("unless", []), claim) == 0:
                names.append(r["name"])
        if names:
            return {"answer": word, "because": names}
    return {"answer": "manager", "because": []}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps([look(case["rules"], x) for x in case["claims"]], sort_keys=True))
