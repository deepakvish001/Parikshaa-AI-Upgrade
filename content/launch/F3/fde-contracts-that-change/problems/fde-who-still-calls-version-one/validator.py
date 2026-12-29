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


def day(s):
    need(isinstance(s, str) and re.fullmatch(r"202[678]-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])", s), "a day")
    need(int(s[8:]) <= {"02": 29 if s[:4] == "2028" else 28, "04": 30, "06": 30, "09": 30, "11": 30}.get(s[5:7], 31), "no such day")
    return s


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"today", "sunsets", "log"}, "today, sunsets and log")
    day(c["today"])
    need(1 <= len(c["sunsets"]) <= 5 and len(c["log"]) <= 100, "sizes")
    for s in c["sunsets"].values():
        day(s)
    for x in c["log"]:
        need(set(x) == {"day", "caller", "version", "calls"}, "day, caller, version and calls")
        need(day(x["day"]) <= c["today"], "a line later than today")
        need(type(x["calls"]) is int and 1 <= x["calls"] <= 100000, "calls out of range")

need(AT == len(DATA), "extra lines at the end")
