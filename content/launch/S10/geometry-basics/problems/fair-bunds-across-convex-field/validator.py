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


n, m = ints(2, 1, 8 * 10**18)
need(3 <= n <= 30000, "n is out of range")
pts = [tuple(ints(2, -10**9, 10**9)) for i in range(n)]
signs = set()
for i in range(n):
    (ax, ay), (bx, by), (cx, cy) = pts[i - 2], pts[i - 1], pts[i]
    c = (bx - ax) * (cy - by) - (by - ay) * (cx - bx)
    need(c != 0, "three stones on one line")
    signs.add(c > 0)
need(len(signs) == 1, "the field must be convex")
half = [(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) for i in range(n)]
ups = [dy > 0 or (dy == 0 and dx > 0) for dx, dy in half]
need(sum(1 for i in range(n) if ups[i] != ups[i - 1]) == 2, "the boundary winds more than once")

need(AT == len(DATA), "extra lines at the end")
