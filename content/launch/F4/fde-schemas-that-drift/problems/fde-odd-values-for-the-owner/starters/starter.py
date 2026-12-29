import datetime
import json
import re


def odd_values(types, rows):
    # TODO: count the filled and the odd cells, keep a few examples
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(odd_values(case["types"], case["rows"])))


main()
