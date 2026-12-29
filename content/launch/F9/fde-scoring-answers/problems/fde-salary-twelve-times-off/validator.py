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


def whole(x, hi):
    return type(x) is int and 0 <= x <= hi


for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"rules", "rows"} and 1 <= len(c["rules"]) <= 5 and len(c["rows"]) <= 100, "1 to 5 fields, at most 100 rows")
    for r in c["rules"].values():
        need(set(r) == {"abs", "pct"} and whole(r["abs"], 100000) and whole(r["pct"], 50), "abs or pct out of range")
    for r in c["rows"]:
        need(set(r) == {"field", "key", "read"} and r["field"] in c["rules"], "a known field")
        need(whole(r["key"], 10**8) and (r["read"] is None or whole(r["read"], 10**8)), "key or read out of range")

need(AT == len(DATA), "extra lines at the end")
