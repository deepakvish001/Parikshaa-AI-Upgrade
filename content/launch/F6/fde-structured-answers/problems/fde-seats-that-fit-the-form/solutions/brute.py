import json

SHAPES = {"text": "str", "whole": "int", "yesno": "bool"}


def faults(request, fields):
    empty = [f["name"] for f in fields if f["name"] not in request or request[f["name"]] is None
             or (type(request[f["name"]]).__name__ == "str" and request[f["name"]].strip() == "")]
    given = [f for f in fields if f["name"] not in empty]
    typed = [f["name"] for f in given if type(request[f["name"]]).__name__ != SHAPES[f["type"]]]
    left = [f for f in given if f["name"] not in typed]
    ranged = [f["name"] for f in left if f["type"] == "whole"
              and sorted([f.get("min", -10**12), request[f["name"]], f.get("max", 10**12)])[1] != request[f["name"]]]
    named = [f["name"] for f in left if f["type"] == "text" and "allowed" in f and f["allowed"].count(request[f["name"]]) == 0]
    needed = [f["name"] for f in fields if f["required"] and f["name"] in empty]
    out = []
    for f in fields:
        for names, problem in ((needed, "missing"), (typed, "wrong type"), (ranged, "out of range"), (named, "not allowed")):
            if f["name"] in names:
                out.append({"field": f["name"], "problem": problem})
                break
    extra = sorted(set(request) - set(f["name"] for f in fields))
    return out + [{"field": k, "problem": "unknown field"} for k in extra]


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(faults(case["request"], case["fields"]), sort_keys=True))
