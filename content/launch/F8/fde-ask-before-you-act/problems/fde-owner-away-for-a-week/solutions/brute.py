import json


def own_limit(past, who, right):
    for e in reversed(past):
        if e["do"] == "leave" and e["who"] == who:
            return 0
        if e["do"] == "give" and e["who"] == who and e["right"] == right:
            return e["up_to"]
    return 0


def cover_worth(past, of, by, right, day):
    for e in reversed(past):
        if e["do"] == "leave" and e["who"] in (of, by):
            return 0
        if e["do"] == "cover" and (e["of"], e["by"], e["right"]) == (of, by, right):
            return min(e["up_to"], own_limit(past, of, right)) if e["until"] >= day else 0
    return 0


def judge(agent, past, e, people):
    right, amount = e["right"], e["amount"]
    if right not in agent or agent[right] < amount:
        return {"verdict": "stop", "why": "agent"}
    p = [x["who"] for x in past if x["do"] == "ask" and x["job"] == e["job"]][0]
    if own_limit(past, p, right) >= amount:
        return {"verdict": "run", "asked_by": p, "name": p}
    best = None
    for of in people:
        worth = cover_worth(past, of, p, right, e["day"])
        if worth >= amount and (best is None or worth < best[0]):
            best = (worth, of)
    if best:
        return {"verdict": "run", "asked_by": p, "name": best[1]}
    whom = [q for q in people if own_limit(past, q, right) >= amount]
    return {"verdict": "ask", "whom": whom} if whom else {"verdict": "stop", "why": "nobody"}


for _ in range(int(input())):
    case = json.loads(input())
    events = case["events"]
    people = sorted({e[k] for e in events for k in ("who", "of", "by") if k in e})
    print(json.dumps([judge(case["agent"], events[:i], e, people) for i, e in enumerate(events) if e["do"] == "step"], sort_keys=True))
