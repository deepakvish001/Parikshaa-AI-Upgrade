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


n, q = ints(2, 1, 30000)
need(n >= 3 and q <= 15000, "bad n or q")
pts = [tuple(ints(2, -10**6, 10**6)) for _ in range(n)]
import math
turned = 0.0
for i in range(n):
    a, b, c = pts[i - 2], pts[i - 1], pts[i]
    u, v = (b[0] - a[0], b[1] - a[1]), (c[0] - b[0], c[1] - b[1])
    cr = u[0] * v[1] - u[1] * v[0]
    need(cr > 0, "not strictly convex counter-clockwise")
    turned += math.atan2(cr, u[0] * v[0] + u[1] * v[1])
need(abs(turned - 2 * math.pi) < 1, "polygon winds more than once")
for _ in range(q):
    x1, y1, x2, y2 = ints(4, -10**6, 10**6)
    need((x1, y1) != (x2, y2), "the ends of a run must differ")

need(AT == len(DATA), "extra lines at the end")
