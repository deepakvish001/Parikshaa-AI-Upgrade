import json
from datetime import datetime, timedelta

DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
FORM = "%Y-%m-%dT%H:%M"


def next_start(now, minutes, metro):
    # TODO: find the first night with enough room
    return now


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(next_start(case["now"], case["minutes"], case["metro"])))


main()
