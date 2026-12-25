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


import math
m, n, limit = ints(3, 1, 2 * 10**5)
need(m <= 10**5, "m is too large")
need(n <= m, "n is at most m")
p = ints(n, 0, m - 1)
need(all(p[i] < p[i + 1] for i in range(n - 1)), "the teeth must be increasing")
need(limit >= m / n * (1 + math.log(n)) + 1 - 1e-6, "K is too small")

need(AT == len(DATA), "extra lines at the end")
