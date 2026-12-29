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


import json, re
t = ints(1, 1, 100)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"logs", "start", "end"} and set(c["logs"]) == {"gateway", "risk", "link"}, "logs, start, end")
    need(all(len(v) <= 15000 for v in c["logs"].values()), "too many lines")
    for x in c["logs"]["gateway"]:
        r = json.loads(x)
        need(set(r) == {"ts", "msg"} and 1577836800000 <= r["ts"] <= 2082758400000, "ts and msg")
    for x in c["logs"]["link"]:
        need(re.match(r"20[23]\d-\d\d-\d\dT\d\d:\d\d:\d\dZ .", x) is not None, "a link line")
    need(all("\n" not in x for x in c["logs"]["risk"]), "one line each")
    for x in (c["start"], c["end"]):
        need(re.fullmatch(r"20[23]\d-\d\d-\d\d \d\d:\d\d:\d\d", x) is not None, "a time")
    need(c["start"] < c["end"], "start before end")

need(AT == len(DATA), "extra lines at the end")
