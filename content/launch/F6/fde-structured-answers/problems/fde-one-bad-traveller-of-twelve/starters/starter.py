import json


def sort_travellers(items):
    # TODO: keep the good ones, say where and why for the others
    return {"good": items, "bad": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(sort_travellers(case["items"]), sort_keys=True))


main()
