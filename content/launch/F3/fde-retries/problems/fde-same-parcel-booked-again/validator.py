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
for _ in range(ints(1, 1, 200)[0]):
    day = json.loads(line())
    need(isinstance(day, list) and len(day) <= 300, "at most 300 requests")
    for r in day:
        need(isinstance(r["shop"], str) and r["shop"], "shop is text")
        need(isinstance(r["order"], (str, int)) and not isinstance(r["order"], bool), "order is text or a number")
        o = str(r["order"])
        need(1 <= len(o) <= 200 and o.strip(), "order has 1 to 200 characters")
        need(all(c.lower().upper() == c.upper() and len(c.upper()) == 1 for c in o), "letters with one capital form")
        for f in ("parcel", "round"):
            need(r.get(f) is None or 1 <= r[f] <= 1000, "parcel and round are 1 to 1000")

need(AT == len(DATA), "extra lines at the end")
