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


n = ints(1, 3, 30000)[0]
p = [tuple(ints(2, -10**6, 10**6)) for i in range(n)]
need(len(set(p)) == n, "a corner appears twice")
area = sum(p[i - 1][0] * p[i][1] - p[i - 1][1] * p[i][0] for i in range(n))
need(area != 0, "the area must not be zero")
def turn(a, b, c):
    v = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return (v > 0) - (v < 0)
def on(a, b, c):
    return turn(a, b, c) == 0 and min(a[0], b[0]) <= c[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= c[1] <= max(a[1], b[1])
for i in range(n):
    a, b, c = p[i - 2], p[i - 1], p[i]
    need(not (on(a, b, c) or on(c, b, a)), "a side folds back")
if n <= 300:
    for i in range(n):
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue
            a, b, c, d = p[i], p[i + 1], p[j], p[(j + 1) % n]
            cross = turn(a, b, c) * turn(a, b, d) < 0 and turn(c, d, a) * turn(c, d, b) < 0
            need(not (cross or on(a, b, c) or on(a, b, d) or on(c, d, a) or on(c, d, b)), "two sides meet")

need(AT == len(DATA), "extra lines at the end")
