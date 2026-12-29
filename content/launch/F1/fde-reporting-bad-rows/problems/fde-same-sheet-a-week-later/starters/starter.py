import json


def what_jumped(last, now, columns, limits):
    # TODO: tell what the total hides
    return {"renamed": [], "gone": [], "new": [], "moved": [], "blanks": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(what_jumped(case["last"], case["now"], case["columns"], case["limits"]), sort_keys=True))


main()
