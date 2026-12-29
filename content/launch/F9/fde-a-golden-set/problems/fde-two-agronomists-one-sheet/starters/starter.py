import json


def compare_sheets(first, second):
    # TODO: compare what both of them labelled
    return {"both": 0, "same": 0, "percent": None, "mixed": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_sheets(case["first"], case["second"]), sort_keys=True))


main()
