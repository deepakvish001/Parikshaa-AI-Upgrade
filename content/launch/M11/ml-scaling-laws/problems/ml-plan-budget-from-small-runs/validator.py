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


t = ints(1, 1, 60)[0]
sk = sp = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "k p alpha beta")
    k, p = int(row[0]), int(row[1])
    al, be = float(row[2]), float(row[3])
    need(3 <= k <= 50 and p >= 1, "k and p in range")
    need(0.1 <= al <= 0.8 and 0.1 <= be <= 0.8, "powers in range")
    C, U, R, M = [float(x) for x in line().split()]
    need(1e12 <= C <= 1e28 and 1e6 <= U <= 1e14 and 1 <= R <= 100 and R == int(R) and 1e6 <= M <= 1e16, "limits in range")
    sk += k
    sp += p
    for _ in range(k):
        n, d, l = [float(x) for x in line().split()]
        need(1e3 <= n <= 1e13 and 1e3 <= d <= 1e14 and 0 < l <= 20, "a pilot in range")
    for _ in range(p):
        n, d = [float(x) for x in line().split()]
        need(1e3 <= n <= 1e13 and 1e3 <= d <= 1e14, "a plan in range")
        if abs(6 * n * d - C) <= 1e-9 * C:
            need(Fraction(n) * Fraction(d) == Fraction(n * d) and 6 * Fraction(n) * Fraction(d) == Fraction(C), "6 N D is too close to C")
need(sk <= 3000 and sp <= 100000, "sums in range")

need(AT == len(DATA), "extra lines at the end")
