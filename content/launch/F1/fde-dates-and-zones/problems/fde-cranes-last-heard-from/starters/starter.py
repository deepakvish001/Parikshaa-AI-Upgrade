import json
from datetime import datetime, timedelta

FIRST, END = 1420070400, 2082758400  # 2015-01-01 and 2036-01-01 in seconds


def last_heard(messages):
    # TODO: the latest usable time of every machine
    return {}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(last_heard(case["messages"]), sort_keys=True))


main()
