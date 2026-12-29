import json


def report(log):
    out = {"done": [], "put_back": [], "refused": [], "check": []}
    for e in log:
        if e["kind"] != "do":
            continue
        undos = [u["result"] for u in log if u["kind"] == "undo" and u["of"] == e["no"]]
        if e["result"] == "refused":
            out["refused"].append(e["say"] + " (" + e["why"] + ")")
        elif undos.count("ok"):
            out["put_back"].append(e["say"])
        elif undos.count("no answer") or e["result"] == "no answer":
            out["check"].append(e["say"])
        else:
            out["done"].append(e["say"])
    return out


for _ in range(int(input())):
    print(json.dumps(report(json.loads(input())), sort_keys=True))
