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
    need(set(c) == {"readings", "corrections", "window", "last"}, "readings, corrections, window and last")
    need(len(c["readings"]) <= 8 and all(len(r) <= 60 for r in c["readings"].values()), "too many meters or readings")
    keys = [(x["meter"], x["day"]) for x in c["corrections"]]
    need(len(keys) <= 20 and len(set(keys)) == len(keys), "too many corrections, or a meter and day twice")
    need(1 <= c["window"] <= 31, "window out of range")
    days = [d for r in c["readings"].values() for d in r] + [d for _, d in keys] + [c["last"]]
    need(max(days) == c["last"], "a day after last")
    need((date.fromisoformat(max(days)) - date.fromisoformat(min(days))).days <= 440, "the days lie too far apart")
    need(all(x["kwh"] is None or 0 <= x["kwh"] <= 999999 for x in c["corrections"]), "kwh out of range")

need(AT == len(DATA), "extra lines at the end")
