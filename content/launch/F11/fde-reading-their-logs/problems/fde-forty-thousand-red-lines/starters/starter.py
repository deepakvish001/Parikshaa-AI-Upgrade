import json
import re


def group_errors(lines, top):
    # TODO: make the pattern of each text, group, and count
    return {"groups": [], "kinds": 0, "rest": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(group_errors(case["lines"], case["top"]), sort_keys=True))


main()
