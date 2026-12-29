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
def look(text, form):
    try:
        d = datetime.strptime(text, form)
    except ValueError:
        need(False, "a day or time written wrongly")
    need(d.strftime(form) == text and 2020 <= d.year <= 2035, "a day out of range")
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"flag", "hospital", "now"} and set(c["hospital"]) == {"name", "offset"}, "flag, hospital and now")
    f = c["flag"]
    need(set(f) == {"force", "only", "from", "own_from", "until"}, "the five parts of a flag")
    need(type(c["hospital"]["offset"]) is int and -720 <= c["hospital"]["offset"] <= 840, "offset")
    look(c["now"], "%Y-%m-%d %H:%M")
    for d in [f["from"], f["until"]] + list(f["own_from"].values()):
        if d is not None:
            look(d, "%Y-%m-%d")
    need(all(type(v) is bool for v in f["force"].values()), "force holds true and false")
    need(f["only"] is None or type(f["only"]) is list, "only")
    need(max(len(f["force"]), len(f["own_from"]), len(f["only"] or [])) <= 10, "at most 10 hospitals")

need(AT == len(DATA), "extra lines at the end")
