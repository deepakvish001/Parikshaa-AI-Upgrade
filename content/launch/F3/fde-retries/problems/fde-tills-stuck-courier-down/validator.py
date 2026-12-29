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
for _ in range(ints(1, 1, 200)[0]):
    c = json.loads(line())
    need(set(c) == {"limit", "rest", "calls"}, "limit, rest and calls")
    need(1 <= c["limit"] <= 10 and 1 <= c["rest"] <= 600, "limit or rest out of range")
    need(len(c["calls"]) <= 2000, "at most 2000 calls")
    need([x[0] for x in c["calls"]] == sorted(x[0] for x in c["calls"]), "calls are sorted by time")
    for at, takes, status in c["calls"]:
        need(0 <= at <= 100000 and 1 <= takes <= 60, "at or takes out of range")
        need(status == 0 or 200 <= status <= 599, "status")

need(AT == len(DATA), "extra lines at the end")
