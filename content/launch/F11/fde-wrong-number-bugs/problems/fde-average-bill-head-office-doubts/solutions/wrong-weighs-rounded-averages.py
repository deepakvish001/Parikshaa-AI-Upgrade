import json


def half_up(x, d):
    """x / d as the nearest whole number; a half goes up. This helper is right."""
    return (2 * x + d) // (2 * d)


def average_bill(days):
    money, bills = {}, {}
    for d in days:
        name = d["branch"]
        money[name] = money.get(name, 0) + d["paise"]
        bills[name] = bills.get(name, 0) + d["bills"]
    branches = {name: half_up(money[name], bills[name]) if bills[name] else None for name in money}
    everyone = sum(bills.values())
    chain = half_up(sum(branches[name] * bills[name] for name in bills if bills[name]), everyone) if everyone else None
    return {"branches": branches, "chain": chain}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(average_bill(case["days"]), sort_keys=True))


main()
