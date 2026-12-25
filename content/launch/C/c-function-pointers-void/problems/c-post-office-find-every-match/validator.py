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
n, m, q = ints(3, 1)
need(n <= 50000 and m <= 20000 and q <= 20, "a size is too large")
ints(n, -2**31, 2**31 - 1)
for _ in range(m):
    t = line().split()
    need(len(t) == 2 and re.fullmatch("[a-z]{1,11}", t[0]) and -2**31 <= int(t[1]) < 2**31, "bad parcel")
for _ in range(q):
    t = line().split()
    need(len(t) == 2 and t[0] in ("T", "W", "S"), "bad question")
    if t[0] == "S":
        need(re.fullmatch("[a-z]{1,11}", t[1]), "bad town")
    else:
        need(-2**31 <= int(t[1]) < 2**31, "bad number")

need(AT == len(DATA), "extra lines at the end")
