import json


def enough(pilot, points):
    # TODO: one report for all rows, then one for each kind
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(enough(case["pilot"], case["points"]), sort_keys=True))


main()
