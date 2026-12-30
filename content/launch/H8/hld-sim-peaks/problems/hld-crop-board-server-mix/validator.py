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
t = ints(1, 1, 10)[0]
names = {"open": (0, 23), "close": (1, 24), "full_price": (1, 1000), "market_price": (1, 1000), "hour_price": (1, 1000), "full_deposit": (0, 1000), "market_deposit": (0, 1000), "spare": (0, 300), "cash": (0, 10**6), "budget": (1, 10**10)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"kinds"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["open"] < c["close"], "open before close")
    need(1 <= len(c["kinds"]) <= 4, "1 to 4 kinds of day")
    for days, wanted in c["kinds"]:
        need(type(days) is int and 1 <= days <= 200, "days out of range")
        need(len(wanted) == 24 and all(type(s) is int and 0 <= s <= 300 for s in wanted), "wanted has 24 numbers from 0 to 300")

need(AT == len(DATA), "extra lines at the end")
