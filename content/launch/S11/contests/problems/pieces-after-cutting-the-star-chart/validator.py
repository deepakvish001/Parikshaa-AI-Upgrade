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


n = ints(1, 1, 30000)[0]
xs, ys = set(), set()
total_x = total_y = 0
for _ in range(n):
    a, b, c, d = ints(4, 0, 100000)
    if b == d:
        need(a < c, "a horizontal cut needs x1 < x2")
        xs.update((a, c))
        ys.add(b)
        total_x += 2
        total_y += 1
    else:
        need(a == c and b < d, "a cut must be horizontal or vertical")
        xs.add(a)
        ys.update((b, d))
        total_x += 1
        total_y += 2
need(len(xs) == total_x, "an x is repeated")
need(len(ys) == total_y, "a y is repeated")

need(AT == len(DATA), "extra lines at the end")
