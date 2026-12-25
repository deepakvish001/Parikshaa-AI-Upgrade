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
pts = [ints(2, -10**6, 10**6) for _ in range(n)]
flips = 0
halves = []
for i in range(n):
    a, b, c = pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
    need((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 0, "every corner must turn left")
    halves.append(0 if (b[1] - a[1] > 0 or (b[1] == a[1] and b[0] > a[0])) else 1)
for i in range(n):
    flips += halves[i] != halves[i - 1]
need(flips == 2, "the boundary must go around once")

need(AT == len(DATA), "extra lines at the end")
