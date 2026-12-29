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
LO, HI = date(2015, 1, 1), date(2035, 12, 31)
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"slips", "breakdowns", "rates", "long", "as_of"}, "slips, breakdowns, rates, long and as_of")
    need(len(c["slips"]) <= 200 and len(c["breakdowns"]) <= 100 and 1 <= c["long"] <= 365, "sizes or long out of range")
    now = date.fromisoformat(c["as_of"])
    for s in c["slips"]:
        need(set(s) == {"crane", "from", "to", "paid"} and 0 <= s["paid"] <= 10**10, "a slip of another form")
        need(LO <= date.fromisoformat(s["from"]) <= date.fromisoformat(s["to"] or c["as_of"]) <= now <= HI, "the days of a slip")
        need(s["crane"] in c["rates"], "a crane without a rate")
    for s in c["breakdowns"]:
        need(set(s) == {"crane", "from", "to"} and LO <= date.fromisoformat(s["from"]) <= date.fromisoformat(s["to"]) <= HI, "the days of a breakdown")
    for r in c["rates"].values():
        need(1 <= r["long_day"] <= r["day"] <= 10**8, "a rate out of range")

need(AT == len(DATA), "extra lines at the end")
