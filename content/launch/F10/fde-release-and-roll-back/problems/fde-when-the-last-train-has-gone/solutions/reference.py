import json
from datetime import datetime, timedelta

DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
FORM = "%Y-%m-%dT%H:%M"


def next_start(now, minutes, metro):
    ahead = timedelta(minutes=metro["ahead"])
    need = timedelta(minutes=minutes)
    here = datetime.strptime(now, FORM) + ahead
    midnight = here.replace(hour=0, minute=0)
    for k in range(-1, 80):
        day = midnight + timedelta(days=k)
        window = metro["nights"].get(DAYS[day.weekday()])
        if window is None or day.strftime("%Y-%m-%d") in metro["no_work"]:
            continue
        begin, end = [day + timedelta(hours=int(w[:2]), minutes=int(w[3:])) for w in window]
        if end <= begin:
            end += timedelta(days=1)
        start = max(here, begin)
        if start + need <= end:
            return (start - ahead).strftime(FORM)
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(next_start(case["now"], case["minutes"], case["metro"])))


main()
