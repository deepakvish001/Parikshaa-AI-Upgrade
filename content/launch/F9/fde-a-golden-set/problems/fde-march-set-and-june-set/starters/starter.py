import json


def compare(log, old, new):
    # TODO: build both versions of the set, then count
    return {"old": [0, 0], "new": [0, 0], "fair_old": [0, 0], "fair_new": [0, 0]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare(case["log"], case["old"], case["new"]), sort_keys=True))


main()
