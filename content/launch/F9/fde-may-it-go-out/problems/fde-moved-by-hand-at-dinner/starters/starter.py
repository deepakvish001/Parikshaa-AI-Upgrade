import json


def alarms(events, minutes, need, gap):
    # TODO: watch both versions in the same minutes
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(alarms(case["events"], case["minutes"], case["need"], case["gap"])))


main()
