import json


def first_bad_night(columns, versions, running, plan):
    # TODO: walk through the nights and stop at the first bad one
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(first_bad_night(case["columns"], case["versions"], case["running"], case["plan"]), sort_keys=True))


main()
