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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"machine", "now", "limits"}, "machine, now and limits")
    m, now, lim = c["machine"], c["now"], c["limits"]
    need(set(m) == {"started", "set_up", "beat", "leaving", "links"}, "the fields of a machine")
    need(0 <= now <= 10**6 and 0 <= m["started"] <= now, "now or started out of range")
    need(set(lim) == {"start", "beat", "link"} and all(1 <= v <= 3600 for v in lim.values()), "limits out of range")
    need(type(m["set_up"]) is bool and type(m["leaving"]) is bool, "flags")
    need(m["beat"] is None or 0 <= m["beat"] <= now, "beat out of range")
    need(len(m["links"]) <= 8, "at most 8 links")
    for k in m["links"].values():
        need(type(k["must"]) is bool and (k["ok_at"] is None or 0 <= k["ok_at"] <= now), "a link")

need(AT == len(DATA), "extra lines at the end")
