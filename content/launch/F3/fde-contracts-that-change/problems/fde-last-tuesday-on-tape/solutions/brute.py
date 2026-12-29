import json


def same(a, b, skip):
    if type(a) is not type(b):
        return False
    if isinstance(a, dict):
        ka, kb = [k for k in a if k not in skip], [k for k in b if k not in skip]
        return sorted(ka) == sorted(kb) and all(same(a[k], b[k], skip) for k in ka)
    if isinstance(a, list):
        return len(a) == len(b) and all(same(x, y, skip) for x, y in zip(a, b))
    return a == b


def test(case):
    skip, tape = case["ignore"], case["tape"]
    played, answers = [False] * len(tape), []
    for call in case["calls"]:
        hits = []
        for i, entry in enumerate(tape):
            r = entry["request"]
            if r["method"] == call["method"] and r["path"] == call["path"] and same(r["query"], call["query"], skip) and same(r["body"], call["body"], skip):
                hits.append(i)
        waiting = [i for i in hits if not played[i]]
        if waiting:
            played[waiting[0]] = True
            answers.append(tape[waiting[0]]["answer"])
        elif hits and call["method"] == "GET":
            answers.append(tape[hits[-1]]["answer"])
        else:
            answers.append({"status": 0, "why": "not on the tape"})
    return {"answers": answers, "unused": [i for i, p in enumerate(played) if not p]}


for _ in range(int(input())):
    print(json.dumps(test(json.loads(input())), sort_keys=True))
