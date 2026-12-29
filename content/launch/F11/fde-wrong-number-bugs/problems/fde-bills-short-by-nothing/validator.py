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
import re
from decimal import Decimal
t = ints(1, 1, 200)[0]


def value(text, places):
    need(re.fullmatch(r"-?(\d+|\d{1,3}(,\d{3})+)(\.\d{1,%d})?" % places, text) is not None, "not a number as the till writes it: " + text)
    return Decimal(text.replace(",", ""))


for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"bills"} and len(c["bills"]) <= 20, "bills, at most 20")
    for b in c["bills"]:
        need(set(b) == {"no", "lines", "paid"} and 1 <= len(b["lines"]) <= 6 and len(b["paid"]) <= 4, "a bill out of range")
        for x in b["lines"]:
            need(set(x) == {"item", "qty", "rate"}, "item, qty and rate")
            need(0 < value(x["qty"], 3) <= 500 and 0 < value(x["rate"], 2) <= 20000, "qty or rate out of range")
        for p in b["paid"]:
            need(set(p) == {"by", "amount"} and p["by"] in ("cash", "upi", "card"), "by and amount")
            need(-100000 <= value(p["amount"], 2) <= 1000000, "amount out of range")

need(AT == len(DATA), "extra lines at the end")
