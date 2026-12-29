import json


def map_row(mapping, row):
    # TODO: first choice that holds, then its default
    return {"record": {}, "defaulted": [], "unfilled": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(map_row(case["mapping"], case["row"]), sort_keys=True))


main()
