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
    need(set(c) == {"history", "papers", "limit", "least"} and len(c["history"]) <= 1000 and len(c["papers"]) <= 30, "history up to 1000, papers up to 30")
    need(0 <= c["limit"] <= 1000 and 1 <= c["least"] <= 1000, "limit or least out of range")
    need(all(set(h) == {"field", "sure", "right"} and 0 <= h["sure"] <= 100 and type(h["right"]) is bool for h in c["history"]), "field, sure from 0 to 100, right")
    need(len({p["id"] for p in c["papers"]}) == len(c["papers"]), "no paper twice")
    need(all(len(p["fields"]) <= 8 and all(set(v) == {"value", "sure"} and 0 <= v["sure"] <= 100 for v in p["fields"].values()) for p in c["papers"]), "at most 8 fields with value and sure")

need(AT == len(DATA), "extra lines at the end")
