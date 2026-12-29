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
from datetime import date
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"start", "last", "rates"}, "start, last and rates")
    a, b = date.fromisoformat(c["start"]), date.fromisoformat(c["last"])
    need(date(2000, 1, 1) <= a <= b <= date(2050, 12, 31), "start or last out of range")
    need((b.year - a.year) * 12 + b.month - a.month <= 119, "more than 120 months")
    need(1 <= len(c["rates"]) <= 20 and len({r["from"] for r in c["rates"]}) == len(c["rates"]), "1 to 20 rates with their own dates")
    need(min(r["from"] for r in c["rates"]) <= c["start"], "no rate for the first month")
    for r in c["rates"]:
        need(date.fromisoformat(r["from"]).isoformat() == r["from"] and 1 <= r["paise"] <= 10**10, "a rate out of range")

need(AT == len(DATA), "extra lines at the end")
