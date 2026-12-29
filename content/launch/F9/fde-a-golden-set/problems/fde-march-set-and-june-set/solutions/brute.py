import json


def at(log, v, qid):
    text = answer = None
    inside = False
    for e in log:
        if e["id"] != qid or e["v"] > v:
            continue
        if e["op"] == "retire":
            inside = False
        else:
            inside = True
            text = e.get("text", text)
            answer = e.get("answer", answer)
    return (text, answer) if inside else None


for _ in range(int(input())):
    c = json.loads(input())
    n = {"old": [0, 0], "new": [0, 0], "fair_old": [0, 0], "fair_new": [0, 0]}
    for qid in {e["id"] for e in c["log"]}:
        a, b = at(c["log"], c["old"]["v"], qid), at(c["log"], c["new"]["v"], qid)
        for name, there, run in (("old", a, "old"), ("new", b, "new"), ("fair_old", a and a == b, "old"), ("fair_new", a and a == b, "new")):
            if there:
                n[name][1] += 1
                n[name][0] += qid in c[run]["passed"]
    print(json.dumps(n, sort_keys=True))
