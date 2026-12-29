import json


def over(days, name=None):
    money = bills = 0
    for d in days:
        if name is None or d["branch"] == name:
            money += d["paise"]
            bills += d["bills"]
    if bills == 0:
        return None
    whole, rest = divmod(money, bills)
    return whole + (1 if 2 * rest >= bills else 0)


for _ in range(int(input())):
    days = json.loads(input())["days"]
    names = {d["branch"] for d in days}
    print(json.dumps({"branches": {b: over(days, b) for b in names}, "chain": over(days)}, sort_keys=True))
