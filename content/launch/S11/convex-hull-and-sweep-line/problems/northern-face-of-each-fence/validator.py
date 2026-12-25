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


n = ints(1, 1, 20000)[0]
f = []
for _ in range(n):
    a, b, c, d = ints(4, -10**7, 10**7)
    need(a < c, "x1 must be smaller than x2")
    f.append((a, b, c, d))
if n <= 300:
    def side(px, py, qx, qy, rx, ry):
        v = (qx - px) * (ry - py) - (qy - py) * (rx - px)
        return (v > 0) - (v < 0)

    for i in range(n):
        a, b, c, d = f[i]
        for j in range(i):
            e, g, h, k = f[j]
            if max(a, e) <= min(c, h) and max(min(b, d), min(g, k)) <= min(max(b, d), max(g, k)):
                need(not (side(a, b, c, d, e, g) * side(a, b, c, d, h, k) <= 0 and side(e, g, h, k, a, b) * side(e, g, h, k, c, d) <= 0), "two fences meet")

need(AT == len(DATA), "extra lines at the end")
