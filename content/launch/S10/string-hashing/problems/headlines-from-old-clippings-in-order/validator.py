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
n, h = ints(2, 1, 10**5)
need(h <= 10**4, "too many headlines")
s = line()
need(len(s) == n and re.fullmatch("[a-z]+", s), "page must be n lowercase letters")
total = 0
for _ in range(h):
    row = line().split()
    need(all(x.isdigit() for x in row) and row, "a headline line must hold integers")
    t = int(row[0])
    need(t >= 1 and len(row) == 2 * t + 1, "a headline needs t pairs")
    total += t
    for k in range(t):
        l, r = int(row[2 * k + 1]), int(row[2 * k + 2])
        need(1 <= l <= r <= n, "a clipping leaves the page")
need(total <= 5 * 10**4, "too many clippings")

need(AT == len(DATA), "extra lines at the end")
