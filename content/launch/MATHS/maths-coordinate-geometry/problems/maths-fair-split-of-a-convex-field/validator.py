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


n = ints(1, 4, 30000)[0]
p = [ints(2, -10**9, 10**9) for _ in range(n)]
signs = set()
winding = 0
import math
for i in range(n):
    a, b, c = p[i], p[(i + 1) % n], p[(i + 2) % n]
    ux, uy, vx, vy = b[0] - a[0], b[1] - a[1], c[0] - b[0], c[1] - b[1]
    z = ux * vy - uy * vx
    need(z != 0, "three corners in a line")
    signs.add(z > 0)
    winding += math.atan2(z, ux * vx + uy * vy)
need(len(signs) == 1, "not convex")
need(abs(abs(winding) - 2 * math.pi) < 1e-3, "the boundary goes round more than once")

need(AT == len(DATA), "extra lines at the end")
