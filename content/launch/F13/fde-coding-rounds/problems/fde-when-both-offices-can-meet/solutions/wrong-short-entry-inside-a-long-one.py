import json
from datetime import date, datetime, timedelta


def common_windows(offices, first, last, need):
    def stretches(office):
        hours, minutes = office["offset"][1:].split(":")
        shift = timedelta(hours=int(hours), minutes=int(minutes))
        if office["offset"][0] == "-":
            shift = -shift
        busy = sorted(
            (datetime.fromisoformat(b["from"]), datetime.fromisoformat(b["to"]))
            for b in office["busy"] if b["state"] != "cancelled"
        )
        free, day = [], date.fromisoformat(first)
        while day <= date.fromisoformat(last):
            today = day.isoformat()
            name = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][day.weekday()]
            day += timedelta(days=1)
            if name in office["off"] or today in office["holidays"]:
                continue
            at = datetime.fromisoformat(today + " " + office["opens"])
            closes = datetime.fromisoformat(today + " " + office["closes"])
            for start, end in busy:
                if start > at and at < closes:
                    free.append((at - shift, min(start, closes) - shift))
                at = end if end > datetime.fromisoformat(today + " " + office["opens"]) else at
            if at < closes:
                free.append((at - shift, closes - shift))
        return free

    a, b = map(stretches, offices)
    i = j = 0
    windows = []
    while i < len(a) and j < len(b):
        start, end = max(a[i][0], b[j][0]), min(a[i][1], b[j][1])
        if end - start >= timedelta(minutes=need):
            windows.append([start.isoformat(" ", "minutes"), end.isoformat(" ", "minutes")])
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return windows


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(common_windows(case["offices"], case["first"], case["last"], case["need"]), sort_keys=True))


main()
