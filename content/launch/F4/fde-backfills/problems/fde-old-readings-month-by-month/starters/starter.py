import json
from datetime import date, timedelta


def cut(first, last, days):
    # TODO: cut the period into requests [from, to]
    return [[first, last]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut(case["first"], case["last"], case["days"])))


main()
