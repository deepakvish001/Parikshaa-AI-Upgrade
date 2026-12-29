import json
import re
from datetime import datetime, timedelta

ZERO = datetime(1970, 1, 1)
INDIA = timedelta(hours=5, minutes=30)


def one_timeline(logs, start, end):
    # TODO: one list of entries from three logs
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(one_timeline(case["logs"], case["start"], case["end"]), sort_keys=True))


main()
