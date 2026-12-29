import json


def follow_order(lines, ref):
    # TODO: learn the IDs, then choose the lines
    return {"lines": [], "system": None, "last": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(follow_order(case["lines"], case["ref"]), sort_keys=True))


main()
