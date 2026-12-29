import json
from datetime import date, timedelta

NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def promised_days(site, weekend, holidays, cutoff, orders):
    # TODO: one promised date for every order
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(promised_days(case["site"], case["weekend"], case["holidays"], case["cutoff"], case["orders"])))


main()
