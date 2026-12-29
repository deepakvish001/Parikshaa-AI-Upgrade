import json


def plan_night(release, installed):
    # TODO: missing needs, a circle, or the waves
    return {"waves": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_night(case["release"], case["installed"]), sort_keys=True))


main()
