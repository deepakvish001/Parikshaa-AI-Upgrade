import json


def doubt_costs(calls, prices):
    answer = {}
    for call in calls:
        usage = call["usage"]
        if usage is None:
            if call["doubt"] in answer:
                answer[call["doubt"]]["unmeasured"] += 1
            continue
        row = answer.setdefault(call["doubt"], {"cost": 0, "unmeasured": 0})
        price = prices[call["model"]]
        cached = usage.get("cached") or 0
        row["cost"] += (usage["input"] - cached) * price["input"]
        row["cost"] += cached * price.get("cached", price["input"])
        row["cost"] += usage["output"] * price["output"]
    return answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(doubt_costs(case["calls"], case["prices"]), sort_keys=True))


main()
