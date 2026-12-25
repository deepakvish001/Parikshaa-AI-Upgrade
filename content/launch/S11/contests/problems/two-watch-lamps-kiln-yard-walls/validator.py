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


n, q = ints(2, 1, 20000)
need(n >= 3, "too few corners")
need(q <= 10000, "too many nights")
p = [ints(2, -10**7, 10**7) for _ in range(n)]
flips = 0
for i in range(n):
    ax, ay = p[i]
    bx, by = p[(i + 1) % n]
    cx, cy = p[(i + 2) % n]
    need((bx - ax) * (cy - by) - (by - ay) * (cx - bx) > 0, "not strictly convex counter-clockwise")
    up1 = (by - ay, bx - ax) > (0, 0)
    up2 = (cy - by, cx - bx) > (0, 0)
    flips += up1 != up2
need(flips == 2, "the boundary winds more than once")
for _ in range(q):
    ints(4, -10**7, 10**7)

need(AT == len(DATA), "extra lines at the end")
