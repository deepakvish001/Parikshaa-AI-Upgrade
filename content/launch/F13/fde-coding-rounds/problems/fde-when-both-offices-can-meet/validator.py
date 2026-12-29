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
import re
from datetime import datetime
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"offices", "first", "last", "need"} and len(c["offices"]) == 2 and 1 <= c["need"] <= 480, "the case")
    gap = (datetime.fromisoformat(c["last"]) - datetime.fromisoformat(c["first"])).days
    need(0 <= gap <= 13, "1 to 14 dates")
    for o in c["offices"]:
        need(re.fullmatch(r"[+-][01][0-9]:[0-5][0-9]", o["offset"]) is not None, "offset")
        need(o["opens"] < o["closes"] <= "23:59" and len(o["busy"]) <= 80, "opens before closes")
        need(set(o["off"]) <= {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"}, "off")
        for b in o["busy"]:
            need(datetime.fromisoformat(b["from"]) < datetime.fromisoformat(b["to"]) and b["state"] in ("fixed", "maybe", "cancelled"), "a busy entry")

need(AT == len(DATA), "extra lines at the end")
