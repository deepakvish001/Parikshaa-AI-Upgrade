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
    need(set(c) == {"limits", "hold", "events"} and 1 <= c["hold"] <= 3600, "limits, hold and events")
    need(all(0 <= v <= 10 ** 9 for v in c["limits"].values()), "a limit is out of range")
    need(len(c["events"]) <= 1000, "at most 1000 events")
    last, asked = "", {}
    for e in c["events"]:
        size = {"start": 5, "finish": 3, "top_up": 4, "left": 3}
        need(len(e) == size.get(e[0]), "an event's form")
        if e[0] != "finish":
            at = e[3] if e[0] == "start" else e[2]
            datetime.strptime(at, "%Y-%m-%dT%H:%M:%SZ")
            need(at >= last, "time never goes back")
            last = at
        if e[0] != "left":
            need((0 if e[0] == "finish" else 1) <= e[-1] <= 10 ** 9, "an amount is out of range")
        if e[0] == "start":
            need(asked.setdefault(e[1], (e[2], e[4])) == (e[2], e[4]), "the same call asks for the same thing")

need(AT == len(DATA), "extra lines at the end")
