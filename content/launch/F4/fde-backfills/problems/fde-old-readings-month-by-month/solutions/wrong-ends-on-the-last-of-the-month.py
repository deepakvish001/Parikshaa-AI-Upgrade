import json
from datetime import date, timedelta


def cut(first, last, days):
    day = date.fromisoformat(first)
    stop = date.fromisoformat(last) + timedelta(days=1)
    requests = []
    while day < stop:
        next_month = (day.replace(day=1) + timedelta(days=32)).replace(day=1)
        to = min(day + timedelta(days=days), next_month, stop)
        shown = to - timedelta(days=1) if to == next_month and to > day + timedelta(days=1) else to
        requests.append([day.isoformat(), shown.isoformat()])
        day = to
    return requests


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut(case["first"], case["last"], case["days"])))


main()
