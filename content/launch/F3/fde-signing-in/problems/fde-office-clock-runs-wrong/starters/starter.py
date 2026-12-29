import json
from email.utils import parsedate_to_datetime


def signing_time(now, replies):
    # TODO: work out the service's time from its answers
    return now // 1000


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(signing_time(case["now"], case["replies"]))


main()
