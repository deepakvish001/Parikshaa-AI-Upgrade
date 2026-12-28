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
words = weights = 0


def rows(count, width):
    for _ in range(count):
        row = line().split()
        need(len(row) == width and all(-100 <= float(v) <= 100 for v in row), "a row of the right width, from -100 to 100")


for _ in range(t):
    B, T, d, h = ints(4, 1, 200)
    words += B * T * d
    weights += d * h
    need(words <= 40000 and weights <= 20000, "the sums over all cases")
    rows(B * T, d)
    rows(d, h)
    rows(1, h)
    rows(h, d)
    rows(1, d)

need(AT == len(DATA), "extra lines at the end")
