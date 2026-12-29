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
    need(set(c) == {"lines", "coupon", "card"}, "lines, coupon and card")
    need(1 <= len(c["lines"]) <= 30, "1 to 30 lines")
    for x in c["lines"]:
        need(set(x) == {"item", "qty", "price", "rate"}, "item, qty, price and rate")
        need(1 <= x["qty"] <= 50 and 1 <= x["price"] <= 500000 and x["rate"] in (0, 5, 18), "a line out of range")
    k = c["coupon"]
    if k is not None:
        need(set(k) in ({"percent", "max"}, {"paise"}), "the coupon's fields")
        need(1 <= k.get("percent", 1) <= 100 and 1 <= k.get("max", 1) <= 10000000 and 1 <= k.get("paise", 1) <= 10000000, "the coupon out of range")
    need(0 <= c["card"] <= 10000000, "card out of range")

need(AT == len(DATA), "extra lines at the end")
