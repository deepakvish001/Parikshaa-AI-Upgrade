import json
from datetime import date, timedelta


def forecast(start, spent, holidays, month, budget):
    first = date.fromisoformat(start)
    off = {date.fromisoformat(h) for h in holidays}
    real, usual, sunday = {}, {}, 0
    for i, amount in enumerate(spent):
        day = first + timedelta(days=i)
        real[day] = amount
        if day.weekday() == 6:
            sunday = amount
        elif day not in off:
            usual[day.weekday()] = amount
    n = len(usual)
    average = (2 * sum(usual.values()) + n) // (2 * n)

    bill, over_on = 0, None
    day = date.fromisoformat(month + "-01")
    this_month = day.month
    while day.month == this_month:
        if day in real:
            bill += real[day]
        elif day > first:
            if day.weekday() == 6 or day in off:
                bill += sunday
            else:
                bill += usual.get(day.weekday(), average)
        if over_on is None and bill > budget:
            over_on = day.isoformat()
        day += timedelta(days=1)
    return {"bill": bill, "over_on": over_on}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(forecast(c["start"], c["spent"], c["holidays"], c["month"], c["budget"]), sort_keys=True))


main()
