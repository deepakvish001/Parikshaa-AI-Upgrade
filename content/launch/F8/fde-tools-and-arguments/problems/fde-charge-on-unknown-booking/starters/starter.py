import json
import re


def unseen_ids(history, args):
    # TODO: which IDs can the model not have seen?
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = unseen_ids(case["history"], case["args"])
        print(json.dumps(sorted(found, key=lambda x: x["field"]), sort_keys=True))


main()
