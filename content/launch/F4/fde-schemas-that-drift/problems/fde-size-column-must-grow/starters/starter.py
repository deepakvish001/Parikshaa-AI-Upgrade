import json
import re

NUMBER = re.compile(r"-?(0|[1-9][0-9]*)(?:\.([0-9]+))?")
DATE = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")


def widen(column, values):
    # TODO: decide the kind, then the size
    return column


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(widen(case["column"], case["values"]), sort_keys=True))


main()
