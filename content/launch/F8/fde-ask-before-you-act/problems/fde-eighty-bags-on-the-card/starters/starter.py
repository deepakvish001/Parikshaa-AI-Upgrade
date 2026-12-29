import json


def gate(cards, calls):
    # TODO: a yes is for exactly this call, once
    return [{"run": True} for call in calls]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = gate(case["cards"], case["calls"])
        for row in out:
            if "fields" in row:
                row["fields"] = sorted(row["fields"])
        print(json.dumps(out, sort_keys=True))


main()
