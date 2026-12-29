import json
from datetime import datetime, timezone


def wait_seconds(headers, now):
    # TODO: seconds, a date, or something that cannot be read
    return int(headers["retry-after"])


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(wait_seconds(case["headers"], case["now"])))


main()
