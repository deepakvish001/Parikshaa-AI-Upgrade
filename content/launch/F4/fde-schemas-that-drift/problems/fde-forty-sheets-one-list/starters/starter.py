import json


def apply_mapping(mapping, row):
    # TODO: follow the rules one by one
    return {"record": {}, "missing": [], "unused": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(apply_mapping(case["mapping"], case["row"]), sort_keys=True))


main()
