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
import datetime
import re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"first", "last", "branches", "bills"}, "first, last, branches and bills")
    days = (datetime.date.fromisoformat(c["last"]) - datetime.date.fromisoformat(c["first"])).days + 1
    need(1 <= days <= 31, "1 to 31 days")
    names = [b["name"] for b in c["branches"]]
    need(1 <= len(names) <= 4 and len(set(names)) == len(names), "1 to 4 different branches")
    for b in c["branches"]:
        need(set(b) == {"name", "clock", "day_starts"} and -720 <= b["clock"] <= 840 and 0 <= b["day_starts"] <= 360, "a branch out of range")
    need(len(c["bills"]) <= 60, "at most 60 bills")
    for b in c["bills"]:
        need(set(b) == {"branch", "at", "paise"} and b["branch"] in names and 1 <= b["paise"] <= 10000000, "a bill out of range")
        need(re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ", b["at"]) is not None, "at is not a UTC time")
        datetime.datetime.strptime(b["at"], "%Y-%m-%dT%H:%M:%SZ")

need(AT == len(DATA), "extra lines at the end")
