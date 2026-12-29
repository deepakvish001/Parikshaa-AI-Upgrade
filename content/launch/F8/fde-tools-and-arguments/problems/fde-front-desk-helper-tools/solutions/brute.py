import json


def run(case, does, args):
    if does == "due":
        return case["bills"].get(args.get("bill"), 0)
    if does == "to_clean":
        return sorted(r for r in case["rooms"] if case["rooms"][r] == "dirty")
    status = case["rooms"].get(args.get("room"))
    if does == "status":
        return status
    return "Room %s is %s." % (args.get("room"), status or "not known")


for _ in range(int(input())):
    case = json.loads(input())
    out = []
    for call in case["calls"]:
        i = len(case["tools"]) - 1
        while case["tools"][i]["name"] != call["tool"]:
            i -= 1
        args = call["args"] if call.get("args") is not None else {}
        out.append({"id": call["id"], "result": run(case, case["tools"][i]["does"], args)})
    print(json.dumps(out, sort_keys=True))
