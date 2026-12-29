import json

ORDER = ["senate", "exam office", "college"]


def fits(c, s):
    return all(s[k] == v for k, v in c["only"].items())


def beats(a, b):
    x, y = ORDER.index(a["office"]), ORDER.index(b["office"])
    return x < y or (x == y and len(a["only"]) > len(b["only"]))


def everybody(claims, student):
    out = [{}]
    for fact in ["campus", "course", "level"]:
        values = [student[fact]]
        if student[fact] is None:
            values = sorted({c["only"][fact] for c in claims if fact in c["only"]}) + ["(another)"]
        out = [dict(s, **{fact: v}) for s in out for v in values]
    return out


for _ in range(int(input())):
    case = json.loads(input())
    claims, student = case["claims"], case["student"]
    people = everybody(claims, student)
    winners = []
    for s in people:
        ok = [c for c in claims if fits(c, s)]
        winners.append([c for c in ok if not any(beats(d, c) for d in ok)])
    fees = [sorted({c["fee"] for c in w}) for w in winners]
    asked = set()
    for i in range(len(people)):
        for j in range(i):
            differ = [k for k in people[i] if people[i][k] != people[j][k]]
            if len(differ) == 1 and fees[i] != fees[j]:
                asked.add(differ[0])
    if asked:
        print(json.dumps({"ask": min(asked)}))
    else:
        print(json.dumps({"fees": fees[0], "sources": sorted({c["source"] for w in winners for c in w})}, sort_keys=True))
