import json
from datetime import date, timedelta


def cut(first, last, days):
    day = date.fromisoformat(first)
    stop = date.fromisoformat(last) + timedelta(days=1)
    requests = []
    while day < stop:
        next_month = (day.replace(day=1) + timedelta(days=32)).replace(day=1)
        gone = (day - date.fromisoformat(first)).days % days
        to = min(day + timedelta(days=days - gone), next_month, stop)
        requests.append([day.isoformat(), to.isoformat()])
        day = to
    return requests


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut(case["first"], case["last"], case["days"])))


main()
