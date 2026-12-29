import json


def doubt_costs(calls, prices):
    # TODO: your code here
    return {}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(doubt_costs(case["calls"], case["prices"]), sort_keys=True))


main()
