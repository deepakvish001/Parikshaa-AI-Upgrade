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
    need(set(c) == {"lines", "subtotal", "freight", "discount", "total"} and 1 <= len(c["lines"]) <= 40, "1 to 40 lines and four numbers at the bottom")
    need(all(type(c[k]) is int and 0 <= c[k] <= 10 ** 14 for k in ("subtotal", "freight", "discount", "total")), "a number at the bottom out of range")
    for x in c["lines"]:
        need(set(x) == {"qty", "price", "amount"} and all(type(v) is int for v in x.values()), "qty, price and amount")
        need(1 <= x["qty"] <= 10 ** 5 and 1 <= x["price"] <= 10 ** 7 and 1 <= x["amount"] <= 10 ** 12, "a number of a line out of range")

need(AT == len(DATA), "extra lines at the end")
