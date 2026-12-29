import json
from datetime import date, timedelta

NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def promised_days(site, weekend, holidays, cutoff, orders):
    closed = {h["on"] for h in holidays if h["site"] in (site, "all")}

    def next_working(day):
        while True:
            day += timedelta(days=1)
            if works(day):
                return day

    def works(day):
        return NAMES[day.weekday()] not in weekend and day.isoformat() not in closed

    answer = []
    for order in orders:
        text, clock = order["at"].split()
        day = date.fromisoformat(text)
        if not works(day):
            day = next_working(day)
        if clock > cutoff:
            day = next_working(day)
        for _ in range(order["days"]):
            day = next_working(day)
        answer.append(day.isoformat())
    return answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(promised_days(case["site"], case["weekend"], case["holidays"], case["cutoff"], case["orders"])))


main()
