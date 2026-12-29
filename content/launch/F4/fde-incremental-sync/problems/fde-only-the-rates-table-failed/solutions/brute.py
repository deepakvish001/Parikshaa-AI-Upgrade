import json


def night(tables, plan, marks):
    needs = {x["name"]: x["needs"] for x in tables}

    def blocker(name):
        for p in needs[name]:
            if blocker(p) is not None or "mark" not in plan[p]:
                return p
        return None

    names = [x["name"] for x in tables]
    end = len(names)
    for i, name in enumerate(names):
        if "down" in plan[name] and blocker(name) is None:
            end = i
            break
    rows, asked = [], []
    for i, name in enumerate(names):
        if i > end:
            rows.append([name, "not tried", ""])
        elif blocker(name) is not None:
            rows.append([name, "waiting", blocker(name)])
        else:
            asked.append([name, marks.get(name, 0)])
            if "mark" in plan[name]:
                rows.append([name, "ok", ""])
                if plan[name]["mark"] is not None:
                    marks[name] = plan[name]["mark"]
            else:
                rows.append([name, "failed", plan[name].get("error", "source down")])
    good = sum(r[1] == "ok" for r in rows)
    word = "down" if end < len(names) else "good" if good == len(rows) else "partial" if good else "failed"
    return {"report": {"tables": rows, "night": word}, "asked": asked, "marks": marks}


for _ in range(int(input())):
    case = json.loads(input())
    marks = {}
    for plan in case["nights"]:
        print(json.dumps(night(case["tables"], plan, marks), sort_keys=True))
