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


t = ints(1, 1, 60)[0]
matches = asked = 0


def floats(count):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(-5000 <= x <= 5000 for x in row), "a row of %d numbers from -5000 to 5000" % count)
    return row


for _ in range(t):
    n, m = ints(2, 1, 8000)
    need(n >= 4 and m <= 5000, "n at least 4, m at most 5000")
    matches += n
    asked += m
    rows = [floats(4) for _ in range(n)]
    for side in ((0, 1), (2, 3)):
        p = [(r[side[0]], r[side[1]]) for r in rows]
        need(len(set(p)) >= 4, "at least four different points")
        if n == 4:
            for skip in range(4):
                a, b, c = [q for i, q in enumerate(p) if i != skip]
                need(abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > 0.01, "no three of four points on a line")
    for _ in range(m):
        floats(2)
need(matches <= 8000 and asked <= 5000, "the sums of n and m are in range")

need(AT == len(DATA), "extra lines at the end")
