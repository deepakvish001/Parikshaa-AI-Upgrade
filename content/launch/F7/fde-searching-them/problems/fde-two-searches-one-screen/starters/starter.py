import json


def join(engines, k):
    # TODO: the places in each engine, then the points of each circular
    return {"hits": [], "down": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(join(case["engines"], case["k"]), sort_keys=True))


main()
