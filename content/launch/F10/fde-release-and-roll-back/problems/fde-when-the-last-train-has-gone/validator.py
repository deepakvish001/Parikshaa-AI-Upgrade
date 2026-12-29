import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import json
from datetime import datetime
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"now", "minutes", "metro"}, "now, minutes and metro")
    m = c["metro"]
    need(set(m) == {"ahead", "nights", "no_work"}, "the fields of a metro")
    d = datetime.strptime(c["now"], "%Y-%m-%dT%H:%M")
    need(d.strftime("%Y-%m-%dT%H:%M") == c["now"] and 2024 <= d.year <= 2030, "now")
    need(1 <= c["minutes"] <= 1440 and -720 <= m["ahead"] <= 840, "minutes or ahead out of range")
    need(set(m["nights"]) <= {"mon", "tue", "wed", "thu", "fri", "sat", "sun"}, "weekdays")
    for a, b in m["nights"].values():
        for x in (a, b):
            need(datetime.strptime(x, "%H:%M").strftime("%H:%M") == x, "a clock time")
        need(a != b, "from is not until")
    need(len(m["no_work"]) <= 10, "at most 10 dates")
    for x in m["no_work"]:
        need(datetime.strptime(x, "%Y-%m-%d").strftime("%Y-%m-%d") == x and 2024 <= int(x[:4]) <= 2030, "a date")

need(AT == len(DATA), "extra lines at the end")
