import sys
from math import comb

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


t = ints(1, 1, 60)[0]
held = cells = 0
for _ in range(t):
    n, d, degree, once = ints(4, 0, 20000)
    need(n >= 1 and 1 <= d <= 6 and 1 <= degree <= 8 and once <= 1, "n, d, degree or once is out of range")
    held += n * d
    cells += n * (sum(comb(d, g) for g in range(1, degree + 1)) if once else comb(d + degree, degree) - 1)
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == d, "d numbers in a row")
        for x in row:
            whole, _, part = x.lstrip("-").partition(".")
            need(whole.isdigit() and (part == "" or part.isdigit()) and len(part) <= 2 and abs(float(x)) <= 5, "a number from -5 to 5 with at most 2 decimals")
need(held <= 100000, "the sum of n d is at most 100000")
need(cells <= 26000000, "the sum of n D is at most 26000000")
q = ints(1, 1, 50)[0]
for _ in range(q):
    d, degree, once = ints(3, 0, 1000)
    need(d >= 1 and 1 <= degree <= 5 and once <= 1, "a question is out of range")

need(AT == len(DATA), "extra lines at the end")
