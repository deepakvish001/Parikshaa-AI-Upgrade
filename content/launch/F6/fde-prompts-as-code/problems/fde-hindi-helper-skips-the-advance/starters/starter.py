import json
import re

PLACE = re.compile(r"\{[a-z_]+\}")
SIGN = re.compile(r"\[[A-Z]+\]")


def compare(english, hindi):
    # TODO: go through the English parts, then look for extra Hindi ones
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare(case["english"], case["hindi"])))


main()
