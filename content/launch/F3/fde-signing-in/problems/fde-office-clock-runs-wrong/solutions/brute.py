import json
import re
from datetime import datetime, timedelta

MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
FORM = re.compile(r"[A-Z][a-z]{2}, (\d\d) ([A-Z][a-z]{2}) (\d{4}) (\d\d):(\d\d):(\d\d) GMT")


def seconds(text):
    m = FORM.fullmatch(text)
    if m is None or m.group(2) not in MONTHS:
        return None
    day, month, year, h, mi, s = m.groups()
    when = datetime(int(year), MONTHS.index(month) + 1, int(day)) - datetime(1970, 1, 1)
    return when // timedelta(seconds=1) + int(h) * 3600 + int(mi) * 60 + int(s)


for _ in range(int(input())):
    case = json.loads(input())
    good = []
    for age, r in enumerate(reversed(case["replies"])):
        date = seconds(r["headers"].get("Date", ""))
        if date is not None and "Age" not in r["headers"] and r["back"] >= r["sent"]:
            good.append((r["back"] - r["sent"], age, date * 1000 - (r["sent"] + r["back"]) // 2))
        if len(good) == 5:
            break
    good.sort()
    print((case["now"] + (good[0][2] if good else 0)) // 1000)
