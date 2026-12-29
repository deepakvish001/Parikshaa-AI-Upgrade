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
from datetime import date, datetime
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"site", "weekend", "holidays", "cutoff", "orders"}, "site, weekend, holidays, cutoff and orders")
    need(len(set(c["weekend"])) == len(c["weekend"]) <= 3 and set(c["weekend"]) <= {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"}, "weekend")
    need(len(c["holidays"]) <= 60 and len(c["orders"]) <= 50, "too many holidays or orders")
    datetime.strptime(c["cutoff"], "%H:%M")
    for h in c["holidays"]:
        need(date.fromisoformat(h["on"]).isoformat() == h["on"] and isinstance(h["site"], str), "a holiday of another form")
    for o in c["orders"]:
        need(datetime.strptime(o["at"], "%Y-%m-%d %H:%M").strftime("%Y-%m-%d %H:%M") == o["at"], "at of another form")
        need(0 <= o["days"] <= 60, "days out of range")

need(AT == len(DATA), "extra lines at the end")
