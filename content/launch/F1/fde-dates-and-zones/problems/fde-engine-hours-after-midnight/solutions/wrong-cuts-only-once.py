import json
from datetime import datetime, timedelta


def engine_minutes(offsets, runs, now):
    totals = {}
    for run in runs:
        ahead = timedelta(minutes=offsets[run["site"]])
        start = datetime.strptime(run["start"], "%Y-%m-%dT%H:%MZ") + ahead
        end = datetime.strptime(run["end"] or now, "%Y-%m-%dT%H:%MZ") + ahead
        while start < end:
            midnight = start.replace(hour=0, minute=0) + timedelta(days=1)
            stop = min(end, midnight) if start.hour or start.minute else end
            key = (run["site"], start.date().isoformat())
            totals[key] = totals.get(key, 0) + (stop - start) // timedelta(minutes=1)
            start = stop
    return [{"site": site, "day": day, "minutes": m} for (site, day), m in sorted(totals.items())]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(engine_minutes(case["offsets"], case["runs"], case["now"]), sort_keys=True))


main()
