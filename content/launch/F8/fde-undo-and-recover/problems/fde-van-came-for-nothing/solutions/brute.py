import json


def plan(case):
    steps = case["steps"]
    no = [(r["tool"], r["arg"], r["why"]) for r in case["refuse"]]
    bad = None
    for i, s in enumerate(steps):
        whys = [w for a, b, w in no if a == s["tool"] and b == s["arg"]]
        if whys:
            bad = (i, whys[0])
            break
    upto = len(steps) if bad is None else bad[0] + 1
    calls = [[s["tool"], s["arg"]] for s in steps[:upto]]
    if bad is None:
        return {"result": {"done": True, "failed": None, "why": None}, "calls": calls}
    for i in range(bad[0] - 1, -1, -1):
        if steps[i]["undo"] is not None:
            calls.append([steps[i]["undo"], "K-" + str(i + 1)])
    return {"result": {"done": False, "failed": steps[bad[0]]["tool"], "why": bad[1]}, "calls": calls}


for _ in range(int(input())):
    print(json.dumps(plan(json.loads(input())), sort_keys=True))
