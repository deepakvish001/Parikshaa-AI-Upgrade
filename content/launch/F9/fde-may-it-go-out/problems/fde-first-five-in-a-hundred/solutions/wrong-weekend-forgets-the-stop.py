import sys
import json


class Desk:
    """Rukmini's desk: it runs a day when it is told to and counts what was moved by hand."""

    def __init__(self, days, first_day):
        self.days, self.first_day, self.shares = days, first_day, []

    def days_left(self):
        return len(self.days) - len(self.shares)

    def weekday(self):
        return (self.first_day + len(self.shares)) % 7

    def run_day(self, share):
        if self.days_left() == 0:
            sys.exit("run_day was called, but no day is left")
        day = self.days[len(self.shares)]
        self.shares.append(share)
        seen = day["came"] * share // 100
        return {"seen": seen, "moved": seen * day["bad"] // 1000}


def open_slowly(desk, steps, need, limit):
    at, seen, moved = 0, 0, 0
    while desk.days_left():
        day = desk.run_day(steps[at])
        seen += day["seen"]
        moved += day["moved"]
        if seen < need:
            continue
        if desk.weekday() >= 5:
            continue
        if moved * 100 > limit * seen:
            while desk.days_left():
                desk.run_day(0)
            return 0
        if at + 1 < len(steps) and desk.weekday() < 5:
            at, seen, moved = at + 1, 0, 0
    return steps[at]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case["days"], case["first_day"])
        after = open_slowly(desk, case["steps"], case["need"], case["limit"])
        print(json.dumps({"shares": desk.shares, "next": after}, sort_keys=True))


main()
