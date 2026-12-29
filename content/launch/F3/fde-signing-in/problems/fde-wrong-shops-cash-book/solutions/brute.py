import json


def day(case):
    diary, results, signins, calls = [], [], 0, 0
    gone, locked = set(), set()
    ids = [c["id"] for c in case["clients"]]
    for e in case["events"]:
        now, who = e["at"], ids[e["client"]]
        if e["do"] == "leave":
            for d in diary:
                if d["asked"] == who:
                    d["kept"] = False
            continue
        if e["do"] != "fetch":
            if e["do"] == "lock":
                locked.add(who)
            else:
                for d in diary:
                    if d["asked"] == who:
                        d["alive"] = False
                if e["do"] == "gone":
                    gone.add(who)
            continue
        said = None
        for turn in range(2):
            hits = [d for d in diary if d["kept"] and d["asked"] == who and d["scope"] == e["scope"] and d["born"] + case["life"] - now > 60]
            if hits:
                d = hits[-1]
            else:
                for old in diary:
                    if old["asked"] == who and old["scope"] == e["scope"]:
                        old["kept"] = False
                signins += 1
                if who in gone:
                    said = "no permission"
                    break
                if case["opens"].get(who, who) != who:
                    said = "wrong client"
                    break
                d = {"asked": who, "scope": e["scope"], "born": now, "kept": True, "alive": True}
                diary.append(d)
            calls += 1
            if not d["alive"] or who in locked or now >= d["born"] + case["life"]:
                d["kept"] = False
                said = 401
                continue
            need = case["needs"].get(e["path"])
            whose = case["mixed"].get(e["path"], who)
            if need is None:
                said = 404
            elif need != e["scope"]:
                said = 403
            elif whose != who:
                d["kept"] = False
                said = "wrong client"
            else:
                said = "%s of %s" % (e["path"], who)
            break
        results.append(said)
    return {"results": results, "signins": signins, "calls": calls}


for _ in range(int(input())):
    print(json.dumps(day(json.loads(input())), sort_keys=True))
