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


T = ints(1, 1, 1000)[0]
total = 0
from math import gcd
for _ in range(T):
    k, D = ints(2, 0, 10**18)
    need(1 <= k <= 16, "k out of range")
    total += 2**k
    period = 1
    for _ in range(k):
        m, u, v = ints(3, 0, 10**18)
        need(m >= 1 and u < m and v < m, "bad bed")
        period = period // gcd(period, m) * m
        need(period <= 10**18, "lcm too large")
need(total <= 2**17, "sum of 2^k too large")

need(AT == len(DATA), "extra lines at the end")
