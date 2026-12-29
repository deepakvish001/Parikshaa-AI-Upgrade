import json
from datetime import datetime, timedelta

FORM = "%Y-%m-%d %H:%M:%S"


def mend_times(alarms, limit):
    # TODO: how wrong is each clock, and which alarms waited?
    return {"slow": {}, "times": [], "late": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(mend_times(case["alarms"], case["limit"]), sort_keys=True))


main()
