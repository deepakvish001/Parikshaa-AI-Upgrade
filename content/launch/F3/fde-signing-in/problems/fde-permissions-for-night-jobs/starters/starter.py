import json


def check_access(rules, granted, calls):
    # TODO: find the calls that would be refused and what to ask for
    return {"refused": [], "unknown": [], "ask": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_access(case["rules"], case["granted"], case["calls"]), sort_keys=True))


main()
