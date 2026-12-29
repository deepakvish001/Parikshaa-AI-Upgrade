import json


def choose(calls, places, least):
    # TODO: first the places of each kind, then the calls
    return {c["kind"]: [] for c in calls}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(choose(case["calls"], case["places"], case["least"]), sort_keys=True))


main()
