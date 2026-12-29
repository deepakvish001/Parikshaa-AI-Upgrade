import json
from datetime import date, datetime, timedelta


def common_windows(offices, first, last, need):
    # TODO: each office's free stretches, then what both have
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(common_windows(case["offices"], case["first"], case["last"], case["need"]), sort_keys=True))


main()
