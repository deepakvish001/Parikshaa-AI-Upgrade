import json
from calendar import monthrange
from datetime import date, timedelta


def rent_bills(start, last, rates):
    # TODO: one bill for every month of the contract
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(rent_bills(case["start"], case["last"], case["rates"]), sort_keys=True))


main()
