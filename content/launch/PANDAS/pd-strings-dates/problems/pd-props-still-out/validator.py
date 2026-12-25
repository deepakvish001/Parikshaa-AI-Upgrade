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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t, = ints(1, 1, 200)
total = 0
for _ in range(t):
    n, m = ints(2, 0, 10000)
    total += n + m
    for _ in range(n + m):
        need(re.fullmatch(r"\| {0,3}[A-Za-z]{1,4} {0,3}- {0,3}[0-9]{1,4} {0,3}\|", raw()), "bad code line")
need(total <= 10000, "too many codes")

need(AT == len(DATA), "extra lines at the end")
