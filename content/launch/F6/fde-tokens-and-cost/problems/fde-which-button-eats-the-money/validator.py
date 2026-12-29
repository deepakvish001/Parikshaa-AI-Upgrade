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
    calls = json.loads(line())["calls"]
    need(len(calls) <= 3000, "at most 3000 calls")
    by = {c["id"]: c.get("parent") for c in calls}
    need(len(by) == len(calls), "ids differ")
    ok = set()
    for c in calls:
        need(set(c) <= {"id", "cost", "parent", "button"} and 0 <= c["cost"] <= 10 ** 7, "a call is out of range")
        need(c.get("button") != "unknown", "no button is called unknown")
        path, at = set(), c["id"]
        while at in by and at not in ok:
            need(at not in path, "a call is above itself")
            path.add(at)
            at = by[at]
        ok |= path

need(AT == len(DATA), "extra lines at the end")
