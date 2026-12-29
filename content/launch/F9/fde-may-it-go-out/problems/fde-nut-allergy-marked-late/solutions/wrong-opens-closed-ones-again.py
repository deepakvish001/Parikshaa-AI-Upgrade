import json


def evening(events, limit):
    desk, reported = {}, set()
    out = {"stopped_at": None, "given_again": [], "to_check": []}
    for number, e in enumerate(events, 1):
        cid = e["id"]
        if e["do"] == "came":
            version = e["to"] if out["stopped_at"] is None else "old"
            desk[cid] = {"version": version, "kind": None, "closed": False}
            continue
        c = desk[cid]
        if e["do"] == "closed":
            c["closed"] = True
        elif e["do"] == "sorted":
            if not c["closed"] and c["kind"] is None and c["version"] == e["by"]:
                c["kind"] = e["kind"]
        elif out["stopped_at"] is None and c["version"] == "new" and c["kind"] is not None:
            reported.add(cid)
            if len(reported) < limit:
                continue
            out["stopped_at"] = number
            for name, other in desk.items():
                if other["version"] != "new":
                    continue
                if other["closed"] and other["kind"] is not None:
                    other["closed"] = False
                if not other["closed"]:
                    other["version"], other["kind"] = "old", None
                    out["given_again"].append(name)
                elif other["kind"] is not None:
                    out["to_check"].append(name)
    out["open"] = {name: [c["version"], c["kind"]] for name, c in desk.items() if not c["closed"]}
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(evening(case["events"], case["limit"]), sort_keys=True))


main()
