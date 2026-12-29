import json


def alike(a, b):
    a = [ch for ch in a.lower() if ch not in " -_."]
    b = [ch for ch in b.lower() if ch not in " -_."]
    return a == b


for _ in range(int(input())):
    case = json.loads(input())
    answers, ran = [], []
    for call in case["calls"]:
        found, near = False, None
        for name in case["tools"]:
            if name == call["tool"]:
                found = True
            if alike(name, call["tool"]):
                near = name
        if found:
            ran.append(call["tool"])
            answers.append({"id": call["id"], "ok": True, "result": case["tools"][call["tool"]]})
        else:
            answers.append({"id": call["id"], "ok": False, "error": "unknown_tool", "did_you_mean": near, "tools": sorted(case["tools"])})
    print(json.dumps({"answers": answers, "ran": ran}, sort_keys=True))
