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


import re
t, = ints(1, 1, 2000)
total = 0
money = re.compile(r"(0|[1-9][0-9]*)\.[0-9][0-9]")
for _ in range(t):
    w = line().split(" ")
    need(len(w) == 2 and w[0].isdigit() and money.fullmatch(w[1]) is not None, "bad bill head")
    n = int(w[0])
    total += n
    need(1 <= n <= 2000, "bad n")
    need(float(w[1]) <= 200000000, "paid too large")
    p = line().split(" ")
    need(len(p) == n, "wrong number of prices")
    need(all(money.fullmatch(x) and 0.01 <= float(x) <= 100000 for x in p), "bad price")
need(total <= 50000, "too many prices")

need(AT == len(DATA), "extra lines at the end")
