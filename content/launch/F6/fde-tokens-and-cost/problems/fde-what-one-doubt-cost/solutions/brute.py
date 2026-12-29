import json


def bill_lines(usage, price):
    seen = usage["cached"] if usage.get("cached") is not None else 0
    seen_price = price["cached"] if "cached" in price else price["input"]
    return [(usage["input"] - seen, price["input"]), (seen, seen_price), (usage["output"], price["output"])]


def doubt_costs(calls, prices):
    answer = {}
    for name in {c["doubt"] for c in calls}:
        mine = [c for c in calls if c["doubt"] == name]
        lines = [x for c in mine if c["usage"] is not None for x in bill_lines(c["usage"], prices[c["model"]])]
        answer[name] = {
            "cost": sum(tokens * price for tokens, price in lines),
            "unmeasured": sum(c["usage"] is None for c in mine),
        }
    return answer


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(doubt_costs(case["calls"], case["prices"]), sort_keys=True))
