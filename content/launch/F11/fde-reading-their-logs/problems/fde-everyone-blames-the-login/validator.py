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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"calls", "usual", "lines", "reach"} and 0 <= c["reach"] <= 3600 and len(c["lines"]) <= 601, "calls, usual, lines, reach")
    names = set(c["calls"]) | {x for v in c["calls"].values() for x in v} | {r["service"] for r in c["lines"]}
    need(len(names) <= 12, "at most 12 services")
    need(all(len(p) == 2 for p in c["usual"]), "pairs")
    last = "00:00:00"
    for r in c["lines"]:
        need(set(r) == {"at", "service", "text"} and re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d:[0-5]\d", r["at"]) is not None, "a line")
        need(last <= r["at"], "lines in time order")
        last = r["at"]

need(AT == len(DATA), "extra lines at the end")
