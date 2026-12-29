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
    need(set(c) == {"stamps", "opens", "closes", "quiet"}, "stamps, opens, closes, quiet")
    for s in c["stamps"] + [c["opens"], c["closes"]]:
        need(re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d:[0-5]\d", s) is not None, "a time HH:MM:SS")
    need(c["stamps"] == sorted(c["stamps"]) and len(c["stamps"]) <= 5000, "stamps in time order, at most 5000")
    need(c["opens"] < c["closes"] and 1 <= c["quiet"] <= 3600, "opens before closes, quiet from 1 to 3600")

need(AT == len(DATA), "extra lines at the end")
