import json


def evening(events, limit):
    # TODO: play the evening, and decide what the stop does
    return {"stopped_at": None, "given_again": [], "to_check": [], "open": {}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(evening(case["events"], case["limit"]), sort_keys=True))


main()
