import json
from datetime import datetime, timedelta

FORM = "%Y-%m-%d %H:%M:%S"


def mend_times(alarms, limit):
    gaps, slow = [], {}
    for a in alarms:
        apart = datetime.strptime(a["arrived"], FORM) - datetime.strptime(a["made"], FORM)
        gap = int(apart.total_seconds())
        gaps.append(gap)
        slow[a["crane"]] = min(slow.get(a["crane"], gap), gap)
    slow = {crane: min(gaps) for crane in slow}
    times, late = [], []
    for a, gap in zip(alarms, gaps):
        error = slow[a["crane"]]
        real = datetime.strptime(a["made"], FORM) + timedelta(seconds=error)
        times.append(real.strftime(FORM))
        if gap - error > limit:
            late.append(a["id"])
    return {"slow": slow, "times": times, "late": late}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(mend_times(case["alarms"], case["limit"]), sort_keys=True))


main()
