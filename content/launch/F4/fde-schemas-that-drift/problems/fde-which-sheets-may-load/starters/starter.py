import json
from collections import Counter


def decide_night(contract, sheets):
    # TODO: judge each sheet, then look at the whole night
    return {"load": [], "held": [], "ours": [], "call": [], "tell": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(decide_night(case["contract"], case["sheets"]), sort_keys=True))


main()
