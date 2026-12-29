import json


def facts_after(log, count):
    facts = {}
    for _, reply in log[:count]:
        for key in reply["facts"]:
            if reply["facts"][key] is not None:
                facts[key] = reply["facts"][key]
    return facts


for _ in range(int(input())):
    case = json.loads(input())
    log, asked, name, turn = [], [], case["start"], {}
    while True:
        asked.append({"name": name, "facts": facts_after(log, len(log)), "notes": len(log)})
        k = turn.get(name, 0)
        turn[name] = k + 1
        script = case["desks"][name]
        reply = script[k] if k < len(script) else script[-1]
        if "answer" in reply:
            returned = {"answer": reply["answer"], "by": name}
            break
        log.append((name, reply))
        other, now = reply["to"], facts_after(log, len(log))
        times = [i + 1 for i, (who, _) in enumerate(log) if who == other]
        why = None
        if other not in case["desks"]:
            why = "no such desk"
        elif times and facts_after(log, times[-1]) == now:
            why = "going round"
        elif len(log) > case["most"]:
            why = "too many"
        if why:
            notes = [{"by": who, "note": r["note"]} for who, r in log]
            returned = {"person": why, "paper": {"request": case["request"], "facts": now, "notes": notes}}
            break
        name = other
    print(json.dumps({"asked": asked, "returned": returned}, sort_keys=True))
