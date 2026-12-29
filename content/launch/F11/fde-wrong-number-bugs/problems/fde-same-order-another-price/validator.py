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
import datetime
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"zones", "book", "orders"} and 1 <= len(c["zones"]) <= 6, "zones, book and orders")
    keys = [tuple(r[:4]) for r in c["book"]]
    need(len(set(keys)) == len(keys), "the book has two prices for one question")
    for r in c["book"]:
        need(len(r) == 5 and type(r[3]) is bool and 1 <= r[1] <= 5000 and 1 <= r[4] <= 1000000, "a row of the book out of range")
    need(len(c["orders"]) <= 30, "at most 30 orders")
    for o in c["orders"]:
        need(set(o) == {"no", "branch", "day", "lines"} and o["branch"] in c["zones"] and 1 <= len(o["lines"]) <= 6, "an order out of range")
        datetime.date.fromisoformat(o["day"])
        for x in o["lines"]:
            need(set(x) == {"item", "size", "qty"} and 1 <= x["size"] <= 5000 and 1 <= x["qty"] <= 200, "a line out of range")

need(AT == len(DATA), "extra lines at the end")
