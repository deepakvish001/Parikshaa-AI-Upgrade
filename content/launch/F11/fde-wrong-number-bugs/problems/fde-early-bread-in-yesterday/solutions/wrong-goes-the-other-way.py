import sys
import json
import re
from datetime import datetime, timedelta


class Store:
    """All bills of all branches, with their times in UTC."""

    def __init__(self, bills):
        self.all = sorted(bills, key=lambda b: b["at"])

    def bills(self, name, start, end):
        for text in (start, end):
            if not re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ", text):
                sys.exit("store.bills wants a UTC time such as 2026-03-15T23:35:00Z, not " + repr(text))
        return [{"at": b["at"], "paise": b["paise"]} for b in self.all if b["branch"] == name and start <= b["at"] < end]


def read(text):
    """The store's text as a datetime, in UTC. This helper is right."""
    return datetime.strptime(text, "%Y-%m-%dT%H:%M:%SZ")


def stamp(moment):
    """A datetime in UTC as the store's text. This helper is right."""
    return moment.strftime("%Y-%m-%dT%H:%M:%SZ")


def wall_time(moment, branch):
    """What the branch's wall clock shows at a moment given in UTC. This helper is right."""
    return (moment + timedelta(minutes=branch["clock"])).strftime("%H:%M")


def daily_report(store, branch, first, last):
    starts = timedelta(minutes=branch["day_starts"])
    ahead = timedelta(minutes=branch["clock"])
    begin = datetime.fromisoformat(first) + starts
    end = datetime.fromisoformat(last) + timedelta(days=1) + starts
    report = {}
    day = begin
    while day < end:
        name = day.date().isoformat()
        report[name] = {"day": name, "bills": 0, "paise": 0, "opened": None}
        day += timedelta(days=1)
    for bill in store.bills(branch["name"], stamp(begin + ahead), stamp(end + ahead)):
        at = read(bill["at"])
        row = report.get((at + ahead - starts).date().isoformat())
        if row is None:
            continue
        row["bills"] += 1
        row["paise"] += bill["paise"]
        if row["opened"] is None:
            row["opened"] = wall_time(at, branch)
    return list(report.values())


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        store = Store(case["bills"])
        out = {b["name"]: daily_report(store, b, case["first"], case["last"]) for b in case["branches"]}
        print(json.dumps(out, sort_keys=True))


main()
