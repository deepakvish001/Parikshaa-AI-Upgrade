import json
import re


def find_fields(lines, labels):
    # TODO: the value of each field with its place
    return {field: None for field in labels}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(find_fields(case["lines"], case["labels"]), sort_keys=True))


main()
