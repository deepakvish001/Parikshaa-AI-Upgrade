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


n, p, q = line().split()
n, p, q = int(n), int(p), int(q)
need(3 <= n <= 40000 and 1 <= p <= 10**13 and 1 <= q <= 10**13, "n, P or Q out of range")
pts = [ints(2, -10**6, 10**6) for _ in range(n)]
e = [(pts[(i + 1) % n][0] - pts[i][0], pts[(i + 1) % n][1] - pts[i][1]) for i in range(n)]
turns = 0
for i in range(n):
    a, b = e[i], e[(i + 1) % n]
    need(a[0] * b[1] - a[1] * b[0] > 0, "not strictly convex and counter-clockwise")
    up = lambda v: v[1] > 0 or (v[1] == 0 and v[0] > 0)
    if up(b) and not up(a):
        turns += 1
need(turns == 1, "the border goes round more than once")

need(AT == len(DATA), "extra lines at the end")
