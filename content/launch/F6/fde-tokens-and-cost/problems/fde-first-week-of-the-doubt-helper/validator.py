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
    need(set(c) == {"start", "spent", "holidays", "month", "budget"}, "the five names of a case")
    first = date.fromisoformat(c["start"])
    need(len(c["spent"]) == 7 and all(0 <= a <= 10 ** 9 for a in c["spent"]), "seven amounts in range")
    off = [date.fromisoformat(h) for h in c["holidays"]]
    need(len(set(off)) == len(off) <= 40, "at most 40 holidays, each once")
    need(sum(0 <= (d - first).days < 7 for d in off) <= 3, "at most 3 holidays in the seven days")
    need(c["start"][:7] <= c["month"] and 0 <= c["budget"] <= 10 ** 11, "month or budget out of range")
    for d in off + [first, date.fromisoformat(c["month"] + "-01")]:
        need(2026 <= d.year <= 2030, "a date is out of range")

need(AT == len(DATA), "extra lines at the end")
