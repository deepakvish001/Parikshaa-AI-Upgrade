import json


def calls(p, first, last):
    return [d for d in range(first, last + 1) if d >= p["next"] and (d - p["next"]) % p["every"] == 0]


def change(case):
    keys = sorted(case["keys"], key=lambda k: k["made"])
    today, log = case["today"], []
    if len(keys) == 1:
        name = "K%d" % (int(keys[0]["id"][1:]) + 1)
        keys.append({"id": name, "made": today, "last_used": None})
        log.append("create " + name)
    old, new = keys
    uses, bad = {}, False
    for p in case["programs"]:
        uses[p["name"]] = p["key"]
        if p["key"] == old["id"]:
            log += ["set %s %s" % (p["name"], new["id"]), "try " + p["name"]]
            uses[p["name"]] = new["id"]
            if p["with_new"] != 200:
                log.append("set %s %s" % (p["name"], old["id"]))
                uses[p["name"]] = old["id"]
                bad = True
    everybody = [(p, uses[p["name"]]) for p in case["programs"]] + [(p, p["key"]) for p in case["others"]]
    if bad:
        return {"result": "not moved", "log": log, "days": 0, "keys": sorted([old["id"], new["id"]]), "stopped": 0}
    used = sorted({d for p, k in everybody if k == old["id"] for d in calls(p, 1, case["nights"])})
    last = (old["made"] if old["last_used"] is None else old["last_used"]) - today
    for d in range(case["nights"] + 1):
        if d in used:
            last = d
        if d - last >= case["quiet"]:
            log.append("revoke " + old["id"])
            stopped = sum(len(calls(p, d + 1, d + 40)) for p, k in everybody if k == old["id"])
            return {"result": "done", "log": log, "days": d, "keys": [new["id"]], "stopped": stopped}
    return {"result": "still used", "log": log, "days": case["nights"], "keys": sorted([old["id"], new["id"]]), "stopped": 0}


for _ in range(int(input())):
    print(json.dumps(change(json.loads(input())), sort_keys=True))
