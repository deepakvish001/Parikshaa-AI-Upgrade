import json


def spots(text, names):
    text = " " + "".join(ch if ch.isalnum() or ch == "-" else " " for ch in text.lower()) + " "
    text = " " + " ".join(text.split()) + " "
    return [x for _, x in sorted((text.find(" " + name + " "), name) for name in names if " " + name + " " in text)]


for _ in range(int(input())):
    case = json.loads(input())
    names, mine = case["names"], [m for m in case["talk"] if m["who"] == "student"]
    begin = 0
    for i in range(1, len(mine)):
        if mine[i]["at"] - mine[i - 1]["at"] > case["gap"]:
            begin = i
    mine = mine[begin:]
    with_rule = [i for i in range(len(mine)) if spots(mine[i]["text"], names["rule"])]
    rules = spots(mine[with_rule[-1]]["text"], names["rule"]) if with_rule else []
    if (not with_rule or with_rule[-1] != len(mine) - 1) and len(rules) != 1:
        print(json.dumps({"choose": rules}))
        continue
    group = [g for m in mine for g in spots(m["text"], names["group"])]
    ask = [a for m in mine[with_rule[-1]:] for a in spots(m["text"], names["ask"])]
    print(json.dumps({"rules": rules, "group": group[-1] if group else None, "ask": ask[-1] if ask else None}, sort_keys=True))
