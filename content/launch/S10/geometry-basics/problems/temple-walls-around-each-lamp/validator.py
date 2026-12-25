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


m = ints(1, 1, 10**4)[0]
walls = []
total = 0
for _ in range(m):
    s = ints(1, 3, 30000)[0]
    total += s
    need(total <= 30000, "too many corners")
    w = [tuple(ints(2, -10**7, 10**7)) for i in range(s)]
    if sum(w[i - 1][0] * w[i][1] - w[i - 1][1] * w[i][0] for i in range(s)) < 0:
        w.reverse()
    for i in range(s):
        a, b, c = w[i - 2], w[i - 1], w[i]
        need((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 0, "a wall is not convex")
    walls.append(w)
if total <= 200:
    def area(w):
        return sum(w[i - 1][0] * w[i][1] - w[i - 1][1] * w[i][0] for i in range(len(w)))
    order = sorted(walls, key=area, reverse=True)
    for big, small in zip(order, order[1:]):
        for px, py in small:
            for i in range(len(big)):
                (ax, ay), (bx, by) = big[i - 1], big[i]
                need((bx - ax) * (py - ay) - (by - ay) * (px - ax) > 0, "walls are not nested")
q = ints(1, 1, 25000)[0]
for _ in range(q):
    ints(2, -10**7, 10**7)

need(AT == len(DATA), "extra lines at the end")
