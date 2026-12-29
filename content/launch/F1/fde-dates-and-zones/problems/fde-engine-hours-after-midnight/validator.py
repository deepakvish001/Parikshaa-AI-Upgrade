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
from datetime import datetime, timedelta
F = "%Y-%m-%dT%H:%MZ"
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"offsets", "runs", "now"}, "offsets, runs and now")
    need(1 <= len(c["offsets"]) <= 6 and all(0 <= v <= 840 for v in c["offsets"].values()), "offsets out of range")
    need(len(c["runs"]) <= 200, "at most 200 runs")
    now = datetime.strptime(c["now"], F)
    for r in c["runs"]:
        need(r["site"] in c["offsets"], "a site without an offset")
        a, b = datetime.strptime(r["start"], F), datetime.strptime(r["end"] or c["now"], F)
        need(a <= b <= now and b - a <= timedelta(days=10), "a run out of range")

need(AT == len(DATA), "extra lines at the end")
