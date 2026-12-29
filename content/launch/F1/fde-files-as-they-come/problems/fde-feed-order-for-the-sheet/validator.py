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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


def check(value, depth):
    if isinstance(value, dict):
        need(depth < 7, "too deep")
        for key in value:
            need(re.fullmatch(r"[a-z0-9_]+", key) is not None, "a name")
            check(value[key], depth + 1)
    elif isinstance(value, list):
        need(all(isinstance(x, str) for x in value), "a list of words")
    else:
        need(value is None or isinstance(value, (str, int)), "a plain value")


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(raw())
    need(set(c) == {"orders", "each"} and len(c["orders"]) <= 30, "orders and each")
    for order in c["orders"]:
        need(isinstance(order, dict), "an order is an object")
        items = order.get(c["each"])
        need(items is None or (isinstance(items, list) and len(items) <= 10 and all(isinstance(i, dict) for i in items)), "the items")
        check({k: v for k, v in order.items() if k != c["each"]}, 0)
        for i in items or []:
            check(i, 1)

need(AT == len(DATA), "extra lines at the end")
