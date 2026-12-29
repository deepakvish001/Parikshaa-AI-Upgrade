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
    need(set(c) == {"steps", "need", "limit", "first_day", "days"}, "steps, need, limit, first_day and days")
    s = c["steps"]
    need(1 <= len(s) <= 8 and s == sorted(set(s)) and 1 <= s[0] and s[-1] <= 100, "steps grow from 1 to 100")
    need(1 <= c["need"] <= 100000 and 0 <= c["limit"] <= 100 and 0 <= c["first_day"] <= 6, "need, limit or first_day out of range")
    need(1 <= len(c["days"]) <= 120, "1 to 120 days")
    for d in c["days"]:
        need(set(d) == {"came", "bad"} and 0 <= d["came"] <= 20000 and 0 <= d["bad"] <= 1000, "came or bad out of range")

need(AT == len(DATA), "extra lines at the end")
