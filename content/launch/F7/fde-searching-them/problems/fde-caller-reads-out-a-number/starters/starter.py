import json
import re


def by_number(question, circulars, offices):
    # TODO: read the numbers of a text in their clean form
    return {"asked": [], "own": [], "mentions": [], "unknown": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = by_number(case["question"], case["circulars"], case["offices"])
        print(json.dumps(got, sort_keys=True))


main()
