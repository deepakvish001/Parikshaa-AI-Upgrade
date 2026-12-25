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


n, q, vx, vy = ints(4)
need(3 <= n <= 30000 and 1 <= q <= 30000, "sizes")
need(abs(vx) <= 100 and abs(vy) <= 100 and (vx or vy), "wind")
c = [tuple(ints(2, -10000, 10000)) for _ in range(n)]
for _ in range(q):
    ints(2, -10000, 10000)
need(len(set(c)) == n, "repeated corner")
import math
turned, area = 0.0, 0
for i in range(n):
    a, b, d = c[i], c[(i + 1) % n], c[(i + 2) % n]
    e = (b[0] - a[0], b[1] - a[1])
    f = (d[0] - b[0], d[1] - b[1])
    z = e[0] * f[1] - e[1] * f[0]
    dot = e[0] * f[0] + e[1] * f[1]
    need(z > 0 or (z == 0 and dot > 0), "not convex counter-clockwise")
    turned += math.atan2(z, dot)
    area += a[0] * b[1] - a[1] * b[0]
need(area > 0 and abs(turned - 2 * math.pi) < 1e-3, "not a simple convex polygon")

need(AT == len(DATA), "extra lines at the end")
