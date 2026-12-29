import json


def settle(kinds, need, floor):
    # TODO: judge what is still possible, not only what was seen
    return {kind: ["passes", 0] for kind in kinds}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["kinds"], case["need"], case["floor"]), sort_keys=True))


main()
