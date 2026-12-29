import json


def spend_by_button(calls):
    # TODO: your code here
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(spend_by_button(case["calls"]), sort_keys=True))


main()
