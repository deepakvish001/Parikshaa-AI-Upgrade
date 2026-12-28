import math
import sys
from fractions import Fraction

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


def three(v):
    """A plain number with at most 3 decimals."""
    whole, _, part = v.removeprefix("-").partition(".")
    return whole.isdigit() and (part.isdigit() and len(part) <= 3 or v.removeprefix("-") == whole)


def thousandths(v):
    return int(Fraction(v) * 1000)


def apart(gap, name):
    """gap is exact, or a float whose error is far below 1e-10."""
    need(gap == 0 or abs(gap) >= 1.0001e-8, f"a {name} is not equal to its line, but nearer than 0.00000001")


def far_from_lines(mu, logvar, kl_line, var_line):
    n = len(mu)
    for m, lv in zip(zip(*mu), zip(*logvar)):
        total, squares = sum(m), sum(v * v for v in m)
        apart(Fraction(n * squares - total * total, n * n * 10**6) - var_line, "variance")
        lv = [max(-20000, min(10000, v)) for v in lv]
        if any(lv):
            price = math.fsum(math.exp(v / 1000) - 1 - v / 1000 for v in lv) + squares / 10**6
            gap = price / (2 * n) - float(kl_line)
            need(abs(gap) >= 1.0001e-8, "a mean KL is too near its line")
        else:
            apart(Fraction(squares, 2 * n * 10**6) - kl_line, "mean KL")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "four numbers in the first line")
    n, k = int(head[0]), int(head[1])
    need(1 <= n <= 5000 and 1 <= k <= 256, "the sizes")
    need(0 <= float(head[2]) <= 10 and 0 <= float(head[3]) <= 10, "the two lines")
    total += n * k
    tables = []
    for limit in (10, 10000):
        rows = []
        for _ in range(n):
            row = line().split()
            need(len(row) == k and all(three(v) and abs(float(v)) <= limit for v in row), "a row of k numbers in range, at most 3 decimals")
            rows.append([thousandths(v) for v in row])
        tables.append(rows)
    far_from_lines(*tables, Fraction(head[2]), Fraction(head[3]))
need(total <= 40000, "the sum of n * k is at most 40000")

need(AT == len(DATA), "extra lines at the end")
