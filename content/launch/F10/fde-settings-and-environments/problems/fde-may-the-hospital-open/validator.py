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
def look(text):
    try:
        return date.fromisoformat(text).isoformat() == text
    except ValueError:
        return False
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"checks", "results", "waivers", "day"} and look(c["day"]), "checks, results, waivers and day")
    left = {x["name"]: x["needs"] for x in c["checks"]}
    need(len(left) == len(c["checks"]) <= 15, "at most 15 checks with different names")
    need(len(c["results"]) <= 40 and len(c["waivers"]) <= 15, "too many results or waivers")
    for x in c["checks"]:
        need(set(x) == {"name", "needs", "fresh_days", "may_waive"} and 0 <= x["fresh_days"] <= 60 and type(x["may_waive"]) is bool, "the parts of a check")
        need(all(y in left for y in x["needs"]) and len(set(x["needs"])) == len(x["needs"]), "a need that is no check")
    for r in c["results"]:
        need(r["check"] in left and look(r["day"]) and r["day"] <= c["day"] and type(r["passed"]) is bool, "a result")
    for w in c["waivers"]:
        need(w["check"] in left and look(w["until"]), "a waiver")
    while left:
        free = [x for x in left if not any(y in left for y in left[x])]
        need(bool(free), "needs in a circle")
        for x in free:
            del left[x]

need(AT == len(DATA), "extra lines at the end")
