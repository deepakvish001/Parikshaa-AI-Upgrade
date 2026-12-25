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
JUNK = {"abc", "kg", "12kg", "NA", "--", "1,200", "?", "five", "2..5", "7-8", "25kg", "x3"}
t = ints(1, 1, 100)[0]
total = 0
for _ in range(t):
    n = ints(1, 0, 20000)[0]
    total += n
    row = [] if n == 0 and AT == len(DATA) else line().split()
    need(len(row) == n, "wrong number of entries")
    for x in row:
        if x not in JUNK:
            need(len(x) <= 8 and re.fullmatch(r"-?[0-9]+(\.[0-9]+)?", x) is not None, "a bad entry")
            need(-500 <= float(x) <= 500 and float(x) * 4 == int(float(x) * 4), "a weight is out of range")
need(total <= 20000, "too many entries")

need(AT == len(DATA), "extra lines at the end")
