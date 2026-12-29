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
    need(set(c) == {"welcome", "events"} and len(c["welcome"]) <= 4 and 1 <= len(c["events"]) <= 80, "welcome and events")
    price, opened = {}, set()
    for i, q, p in c["welcome"]:
        need(i not in price and 1 <= q <= 500 and 1 <= p <= 1000000, "a welcome line out of range")
        price[i] = p
    size = {"open": 2, "add": 5, "change": 4, "pay": 3, "bill": 2}
    for e in c["events"]:
        need(len(e) == size.get(e[0]), "an event with the wrong arguments")
        if e[0] == "open":
            need(e[1] not in opened, "an account opened twice")
            opened.add(e[1])
        need(e[1] in opened, "an account used before it is opened")
        if e[0] == "add":
            need(1 <= e[3] <= 500 and 1 <= e[4] <= 1000000 and price.setdefault(e[2], e[4]) == e[4], "qty or price of add")
        elif e[0] == "change":
            need(0 <= e[3] <= 500, "qty of change")
        elif e[0] == "pay":
            need(1 <= e[2] <= 1000000, "paise of pay")

need(AT == len(DATA), "extra lines at the end")
