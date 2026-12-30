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
t = ints(1, 1, 6)[0]
names = {"noon": (1, 19), "room": (0, 10**5), "move_price": (0, 1000), "budget": (1, 10**5)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"sheets", "rates", "prices"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    s, r, p = c["sheets"], c["rates"], c["prices"]
    need(2 <= len(s) <= 20 and all(type(x) is int and 0 <= x <= 5000 for x in s), "sheets out of range")
    need(len(r) == len(s) and all(len(x) == 3 and all(type(v) is int and 1 <= v <= 1000 for v in x) for x in r), "rates out of range")
    need(c["noon"] < len(s), "noon is one of the slots")
    need(len(p) == 3 and all(type(v) is int and 1 <= v <= 1000 for v in p), "prices out of range")

need(AT == len(DATA), "extra lines at the end")
