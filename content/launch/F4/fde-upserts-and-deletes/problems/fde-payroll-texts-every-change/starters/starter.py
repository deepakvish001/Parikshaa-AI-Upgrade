import json


def changes(saved, tonight):
    # TODO: for each worker, only the fields that are different
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(changes(case["saved"], case["tonight"]), sort_keys=True))


main()
