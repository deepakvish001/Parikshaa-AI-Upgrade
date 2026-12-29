import json


def month(resumes, costs, low, high):
    cost = read = missed = wasted = 0
    for r in resumes:
        price = costs[r["role"]]
        if r["score"] >= high:
            if not r["good"]:
                wasted += 1
                cost += price["wasted"]
        elif r["score"] < low:
            if r["good"]:
                missed += 1
                cost += price["missed"]
        else:
            read += 1
            cost += price["read"]
    return cost, read, missed, wasted


for _ in range(int(input())):
    case = json.loads(input())
    best = None
    for low in range(102):
        for high in range(low, 102):
            cost, read, missed, wasted = month(case["resumes"], case["costs"], low, high)
            if read > case["room"]:
                break
            if best is None or cost < best["cost"] or cost == best["cost"] and read < best["read"]:
                best = {"low": low, "high": high, "cost": cost, "read": read, "missed": missed, "wasted": wasted}
    print(json.dumps(best, sort_keys=True))
