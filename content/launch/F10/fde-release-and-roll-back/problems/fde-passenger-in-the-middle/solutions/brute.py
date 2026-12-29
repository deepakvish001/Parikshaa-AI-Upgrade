import json

for _ in range(int(input())):
    c = json.loads(input())
    notice, limit = c["notice"], c["limit"]
    here = [s for s in c["sales"] if s["at"] <= 0 or s["at"] < notice]
    ends = [s["at"] + s["takes"] for s in here]
    stop = min(limit, max([notice] + ends))
    log = [[0, "not ready"], [notice, "door closed"]]
    for s in here:
        if s["at"] + s["takes"] > limit:
            log.append([limit, ("keep " if s["at"] + s["pays"] <= limit else "cancel ") + s["id"]])
    log.append([stop, "stop"])
    print(json.dumps({"log": log, "refused": 0, "lost": 0}, sort_keys=True))
