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


v = ints(5, 0, 10**18)
p, k, m, a, b = v
need(2 <= p <= 10**9 and all(p % d for d in range(2, int(p ** 0.5) + 1)), "p must be a prime up to 10^9")
need(k >= 1 and m >= 1 and a < p and b < p, "value out of range")
from math import gcd
need(gcd(gcd(k, m), p - 1) <= 50000, "the common divisor is too large")

need(AT == len(DATA), "extra lines at the end")
