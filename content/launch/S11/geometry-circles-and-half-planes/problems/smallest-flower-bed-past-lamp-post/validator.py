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


head = ints(3, -(10**7))
n, px, py = head
need(3 <= n <= 40000, "n is out of range")
p = []
for _ in range(n):
    p.append(tuple(ints(2, -(10**7), 10**7)))
wraps = 0
for i in range(n):
    ax, ay = p[i]
    bx, by = p[(i + 1) % n]
    cx, cy = p[(i + 2) % n]
    need((bx - ax) * (cy - by) - (by - ay) * (cx - bx) > 0, "the polygon must be strictly convex and counter-clockwise")
    need((bx - ax) * (py - ay) - (by - ay) * (px - ax) > 0, "the post must be strictly inside")
    wraps += (ay < py) and (by >= py) and bx >= -(10**8)
need(wraps == 1, "the corners must go around once")

need(AT == len(DATA), "extra lines at the end")
