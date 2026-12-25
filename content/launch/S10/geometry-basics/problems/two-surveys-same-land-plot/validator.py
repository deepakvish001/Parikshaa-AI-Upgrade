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


for part in range(2):
    k = ints(1, 3, 20000)[0]
    pts = [tuple(ints(2, -10**9, 10**9)) for i in range(k)]
    need(len(set(pts)) == k, "a post appears twice")
    area = 0
    for i in range(k):
        area += pts[i - 1][0] * pts[i][1] - pts[i - 1][1] * pts[i][0]
    need(area != 0, "the area must not be zero")

need(AT == len(DATA), "extra lines at the end")
