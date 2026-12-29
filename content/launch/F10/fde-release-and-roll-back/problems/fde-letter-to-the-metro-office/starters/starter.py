import json


def letter(changes, runs, goes_to, parts):
    # TODO: choose the changes that this metro will notice
    return {"act": [], "new": [], "fixed": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(letter(case["changes"], case["runs"], case["goes_to"], case["parts"]), sort_keys=True))


main()
