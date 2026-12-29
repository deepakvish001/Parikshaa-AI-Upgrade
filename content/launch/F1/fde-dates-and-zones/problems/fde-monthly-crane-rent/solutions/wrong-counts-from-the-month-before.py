import json
from calendar import monthrange
from datetime import date, timedelta


def rent_bills(start, last, rates):
    first_day, last_day = date.fromisoformat(start), date.fromisoformat(last)
    at_the_end = first_day.day == monthrange(first_day.year, first_day.month)[1]

    def begins(i):
        year, month = divmod(first_day.year * 12 + first_day.month - 1 + i, 12)
        longest = monthrange(year, month + 1)[1]
        day = longest if at_the_end else min(begins(i - 1).day if i else 31, first_day.day, longest)
        return date(year, month + 1, day)

    bills, i = [], 0
    while begins(i) <= last_day:
        a, following = begins(i), begins(i + 1)
        b = min(last_day, following - timedelta(days=1))
        length, days = (following - a).days, (b - a).days + 1
        rate = max((r for r in rates if r["from"] <= a.isoformat()), key=lambda r: r["from"])["paise"]
        paise = (2 * rate * days + length) // (2 * length)
        bills.append({"from": a.isoformat(), "to": b.isoformat(), "paise": paise})
        i += 1
    return bills


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(rent_bills(case["start"], case["last"], case["rates"]), sort_keys=True))


main()
