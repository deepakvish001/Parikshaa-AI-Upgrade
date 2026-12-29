import json


def replay(log, without):
    table = {}
    for w in reversed(log):
        table[(w["meter"], w["day"])] = w["old"]
    for w in log:
        if w["batch"] not in without:
            table[(w["meter"], w["day"])] = w["new"]
    return table


for _ in range(int(input())):
    c = json.loads(input())
    now, want = replay(c["log"], []), replay(c["log"], c["bad"])
    out = {"put": [], "remove": [], "leave": []}
    for key in sorted({(w["meter"], w["day"]) for w in c["log"] if w["batch"] in c["bad"]}):
        if now[key] == want[key]:
            out["leave"].append(list(key))
        elif want[key] is None:
            out["remove"].append(list(key))
        else:
            out["put"].append([key[0], key[1], want[key]])
    print(json.dumps(out, sort_keys=True))
