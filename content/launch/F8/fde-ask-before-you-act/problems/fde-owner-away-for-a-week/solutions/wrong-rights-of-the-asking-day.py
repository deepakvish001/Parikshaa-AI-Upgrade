import json


def log_steps(agent, events):
    own, covers, askers, log = {}, {}, {}, []
    for e in events:
        if e["do"] == "give":
            own.setdefault(e["who"], {})[e["right"]] = e["up_to"]
        elif e["do"] == "leave":
            own.pop(e["who"], None)
            covers = {key: c for key, c in covers.items() if e["who"] not in key[:2]}
        elif e["do"] == "cover":
            covers[e["of"], e["by"], e["right"]] = e
        elif e["do"] == "ask":
            askers[e["job"]] = (e["who"], json.loads(json.dumps(own)), dict(covers))
        elif e["do"] == "step":
            who, then_own, then_covers = askers[e["job"]]
            log.append(decide(agent, then_own, then_covers, who, e))
    return log


def decide(agent, own, covers, person, step):
    right, amount = step["right"], step["amount"]
    if agent.get(right, 0) < amount:
        return {"verdict": "stop", "why": "agent"}

    def limit(who):
        return own.get(who, {}).get(right, 0)

    if limit(person) >= amount:
        return {"verdict": "run", "asked_by": person, "name": person}
    fits = []
    for c in covers.values():
        if c["by"] == person and c["right"] == right and step["day"] <= c["until"]:
            worth = min(c["up_to"], limit(c["of"]))
            if worth >= amount:
                fits.append((worth, c["of"]))
    if fits:
        return {"verdict": "run", "asked_by": person, "name": min(fits)[1]}
    whom = [who for who in own if limit(who) >= amount]
    if whom:
        return {"verdict": "ask", "whom": whom}
    return {"verdict": "stop", "why": "nobody"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        log = log_steps(case["agent"], case["events"])
        for row in log:
            if "whom" in row:
                row["whom"] = sorted(row["whom"])
        print(json.dumps(log, sort_keys=True))


main()
