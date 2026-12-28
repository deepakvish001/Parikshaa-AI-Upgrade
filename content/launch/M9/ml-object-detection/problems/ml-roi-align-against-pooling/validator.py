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


t = ints(1, 1, 40)[0]
for _ in range(t):
    c, h, w, r, stride, oh, ow, s = ints(8, 1, 80)
    need(c <= 8 and h <= 64 and w <= 64 and stride <= 64 and oh <= 8 and ow <= 8 and s <= 8, "a size is out of range")
    for _ in range(c * h):
        row = line().split()
        need(len(row) == w and all(-100 <= float(v) <= 100 for v in row), "W values from -100 to 100")
    for _ in range(r):
        row = line().split()
        need(len(row) == 4, "four numbers a box")
        a, b, e, f = (float(v) for v in row)
        need(0 <= a < e <= w * stride and 0 <= b < f <= h * stride, "a box inside the image")

need(AT == len(DATA), "extra lines at the end")
