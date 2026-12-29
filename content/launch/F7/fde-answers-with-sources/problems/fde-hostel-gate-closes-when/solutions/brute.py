import json


def number(date):
    y, m, d = date.split("-")
    return int(y) * 400 + int(m) * 32 + int(d)


def holds(p, day):
    return number(p["starts"]) <= day and (p["ends"] is None or number(p["ends"]) >= day)


def newer(q, j, p, i):
    if q["starts"] != p["starts"]:
        return number(q["starts"]) > number(p["starts"])
    if q["issued"] != p["issued"]:
        return number(q["issued"]) > number(p["issued"])
    return j > i


for _ in range(int(input())):
    case = json.loads(input())
    ps, day = case["passages"], number(case["day"])
    use, aside = [], {}
    for i, p in enumerate(ps):
        if number(p["starts"]) > day:
            aside[p["id"]] = "not yet"
        elif not holds(p, day):
            aside[p["id"]] = "over"
        elif p["topic"] is not None and any(q["topic"] == p["topic"] and holds(q, day) and newer(q, j, p, i) for j, q in enumerate(ps)):
            aside[p["id"]] = "older"
        elif p["text"] is None:
            aside[p["id"]] = "taken back"
        else:
            use.append(p["id"])
    print(json.dumps({"use": use, "aside": aside}, sort_keys=True))
