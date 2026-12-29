import json


def written(d, name):
    if d is None or name not in d or d[name] in (None, ""):
        return ""
    return json.dumps(d[name])


for _ in range(int(input())):
    case = json.loads(input())
    labels = []
    for r in case["resumes"]:
        for name in case["fields"]:
            pair = written(r["key"], name), written(r["read"], name)
            if pair == ("", ""):
                continue
            if pair[0] == pair[1]:
                labels.append((name, "right"))
            elif pair[1] == "":
                labels.append((name, "missing"))
            elif pair[0] == "":
                labels.append((name, "invented"))
            else:
                labels.append((name, "wrong"))
    table = {n: {k: labels.count((n, k)) for k in ("right", "wrong", "missing", "invented")} for n in case["fields"]}
    order = sorted(range(len(case["fields"])), key=lambda i: (table[case["fields"][i]]["right"] - sum(table[case["fields"][i]].values()), i))
    worst = case["fields"][order[0]]
    bad = sum(table[worst].values()) - table[worst]["right"]
    print(json.dumps({"fields": table, "check_first": worst if bad else None}, sort_keys=True))
