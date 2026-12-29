import json


def half_up(x, d):
    """x / d as the nearest whole number; a half goes up. This helper is right."""
    return (2 * x + d) // (2 * d)


def mean(values):
    """The mean of the values that are not None, or None."""
    known = [v for v in values if v is not None]
    return half_up(sum(known), len(known)) if known else None
def average_bill(days):
    by_branch = {}
    for d in days:
        average = half_up(d["paise"], d["bills"]) if d["bills"] else None
        by_branch.setdefault(d["branch"], []).append(average)
    branches = {name: mean(averages) for name, averages in by_branch.items()}
    return {"branches": branches, "chain": mean(branches.values())}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(average_bill(case["days"]), sort_keys=True))


main()
