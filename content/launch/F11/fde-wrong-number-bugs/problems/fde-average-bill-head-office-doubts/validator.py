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
    need(set(c) == {"days"} and len(c["days"]) <= 60, "days, at most 60 rows")
    for d in c["days"]:
        need(set(d) == {"branch", "bills", "paise"} and d["branch"] != "", "branch, bills and paise")
        need(type(d["bills"]) is int and 0 <= d["bills"] <= 5000, "bills out of range")
        need(type(d["paise"]) is int and 0 <= d["paise"] <= 1000000000, "paise out of range")
        need(d["bills"] > 0 or d["paise"] == 0, "money without a bill")

need(AT == len(DATA), "extra lines at the end")
