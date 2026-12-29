import json


def text_of(reply):
    return json.dumps(reply, ensure_ascii=False)


for _ in range(int(input())):
    case = json.loads(input())
    n = len(case["rows"])
    part = []
    for row in case["rows"][case["start"]:]:
        new = {}
        for name in row:
            v = row[name]
            new[name] = v if type(v) is not str or len(v) < 41 else v[:39] + "…"
        part.append(new)
    best = None
    most = 0
    while most < len(part) and 7 * most < case["limit"]:
        most += 1
    for k in range(most, -1, -1):
        end = case["start"] + k
        reply = {"rows": part[:k], "total": n, "next": end if end < n else None}
        if len(text_of(reply)) <= case["limit"]:
            best = reply
            break
    if not best["rows"] and part:
        end = case["start"] + 1
        best = {"rows": [{"id": part[0]["id"], "cut": True}], "total": n, "next": end if end < n else None}
    print(json.dumps(best, sort_keys=True))
