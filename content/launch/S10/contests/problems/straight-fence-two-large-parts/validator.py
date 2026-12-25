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


n, k = ints(2, 1, 10**15)
need(3 <= n <= 40000, "n is out of range")
p = [ints(2, -10**7, 10**7) for _ in range(n)]
import math

turning = 0.0
for i in range(n):
    ax, ay = p[(i + 1) % n][0] - p[i][0], p[(i + 1) % n][1] - p[i][1]
    bx, by = p[(i + 2) % n][0] - p[(i + 1) % n][0], p[(i + 2) % n][1] - p[(i + 1) % n][1]
    cross = ax * by - ay * bx
    need(cross > 0, "the polygon is not strictly convex and counter-clockwise")
    turning += math.atan2(cross, ax * bx + ay * by)
need(abs(turning - 2 * math.pi) < 0.01, "the polygon winds more than once")

need(AT == len(DATA), "extra lines at the end")
