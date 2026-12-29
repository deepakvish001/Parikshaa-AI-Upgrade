import json


def last_number(name, reports):
    for r in reversed(reports):
        if r["branch"] == name and r["sold"] is not None:
            return r["sold"]
    return None


def sheet(case):
    out = {"sent": [], "waiting": [], "total": 0, "average": None, "lowest": None}
    low = None
    for name in case["branches"]:
        sold = last_number(name, case["reports"])
        if sold is None:
            out["waiting"].append(name)
            continue
        out["sent"].append(name)
        out["total"] += sold
        if low is None or sold < low:
            low, out["lowest"] = sold, name
    k = len(out["sent"])
    if k > 0:
        whole, rest = divmod(out["total"], k)
        out["average"] = whole + (1 if 2 * rest >= k else 0)
    return out


for _ in range(int(input())):
    print(json.dumps(sheet(json.loads(input())), sort_keys=True))
