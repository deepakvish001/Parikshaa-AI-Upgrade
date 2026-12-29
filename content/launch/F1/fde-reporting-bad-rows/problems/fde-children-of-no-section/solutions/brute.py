import json


def place(case, child):
    """What this child is waiting for: 0 a school, 1 a section, None nothing."""
    if child["school"] not in case["schools"]:
        return 0
    if not any(s["school"] == child["school"] and s["section"] == child["section"] for s in case["sections"]):
        return 1
    return None


for _ in range(int(input())):
    case = json.loads(input())
    asked = [(0, s["school"], "sections", s["row"]) for s in case["sections"] if s["school"] not in case["schools"]]
    load = []
    for c in case["children"]:
        p = place(case, c)
        if p == 0:
            asked.append((0, c["school"], "children", c["row"]))
        elif p == 1:
            asked.append((1, c["school"] + "/" + c["section"], "children", c["row"]))
        else:
            load.append(c["row"])
            s = c["sibling"]
            if s is not None and s not in case["known"] and not any(d["id"] == s and place(case, d) is None for d in case["children"]):
                asked.append((2, s, "children", c["row"]))
    missing = []
    for what, value in sorted({a[:2] for a in asked}):
        rows = {side: [a[3] for a in asked if a[:3] == (what, value, side)] for side in ("sections", "children")}
        missing.append({"what": ("school", "section", "child")[what], "value": value, **rows})
    print(json.dumps({"load": load, "missing": missing}, sort_keys=True))
