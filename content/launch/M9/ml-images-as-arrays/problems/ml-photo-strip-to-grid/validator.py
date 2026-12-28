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
total = 0
for _ in range(t):
    h, w, m, r, c = ints(5, 0, 200000)
    need(1 <= h <= 50000 and 1 <= w <= 50000, "H and W are from 1 to 50000")
    need(m in (h * w, 3 * h * w, 4 * h * w), "m is H * W * C with C 1, 3 or 4")
    need(r < h and c < w, "the pixel is inside the photo")
    total += m
    ints(m, 0, 255)
need(total <= 200000, "the sum of m is at most 200000")

need(AT == len(DATA), "extra lines at the end")
